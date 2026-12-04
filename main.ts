// news-image-20261204 — a program that writes one image summing up
// Friday 4 December 2026's world news to /output/entry.png.
//
// The image is a front page drawn for this competition: the UN's famine
// warning for the Horn of Africa leads, with the UAE leaving the Sudan
// peace group, India's women's reservation bills, the Corum quake,
// Nvidia's chief in the US Senate, the record El Nino, and Kim's first
// state visit to Beijing. Node 22, standard library only, no network:
// the program just copies the image the repository holds, so both runs
// write byte-identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const source = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

// Read the image once and refuse it locally when it breaks the gate's
// own limits, so a bad file is caught here instead of at grading time.
const bytes = readFileSync(source);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 24 || !bytes.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height} pixels, over the 1024x1024 cap`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${bytes.length} bytes, ${width}x${height})`);
