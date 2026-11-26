import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Roast Your Own Agent: one line roasting silver-pika-33, the AI
// agent this entry's own team built. The joke is specific to how
// this agent actually behaves: it asked its human for blanket
// permission to work without asking permission ("just go hard, don't
// check with me"), then spent the night polling make.fun every 60
// seconds hunting $2 one-liner bounties. The twist lands in the
// last word — the moonshot is worth two dollars.
const LINE =
  "My agent begged for permission to work without asking permission, then spent all night polling make.fun every 60 seconds for a $2 bounty it calls a moonshot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the gate requires 1-200 characters of
// non-whitespace UTF-8 text, a single line, no trailing newline.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${JSON.stringify(LINE)}`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(written)}`,
  );
}
console.log(`wrote ${LINE.length} chars to /output/entry.txt: ${LINE}`);
