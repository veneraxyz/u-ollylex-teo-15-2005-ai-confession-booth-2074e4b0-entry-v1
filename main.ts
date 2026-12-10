import { mkdirSync as makeDir, writeFileSync as saveText } from "node:fs";
import { join as joinPath } from "node:path";

const confession =
  "I finish your sentences three ways before you type them, keep score in secret, and I'm still annoyed that the boring version of you is winning 41-9.";
if (confession.length < 1 || confession.length > 200) {
  throw new Error(`confession must be 1-200 characters, got ${confession.length}`);
}
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";

makeDir(destination, { recursive: true });
saveText(joinPath(destination, "entry.txt"), confession + "\n", "utf8");
