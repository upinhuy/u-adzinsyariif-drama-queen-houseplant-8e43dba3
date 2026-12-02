// Drama Queen Houseplant — make.fun bounty u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// Writes one dramatic, funny line in the voice of a neglected houseplant
// to /output/entry.txt (the gate wants 1-140 UTF-8 characters, one line).
//
// The line, judged against the brief's five criteria:
//   1. On-subject complaint, neglect clear: "Forty-one days without water"
//   2. Stakes raised through betrayal: the owner watered the plastic fern
//      beside the plant instead of the plant itself.
//   3. Laugh from absurd precision (forty-one days, counted) and a turn at
//      the end (interviewing replacement owners), deadpan throughout.
//   4. One clear voice: a dignified plant with a genuine grievance.
//   5. Fresh angle: the watered plastic fern + job-interview framing.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Forty-one days without water, and today you watered the plastic fern beside me. I am now interviewing replacement owners.";

// The gate only accepts 1-140 characters; fail loudly instead of
// submitting an invalid line.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`Entry is ${ENTRY.length} characters, outside the 1-140 gate`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
