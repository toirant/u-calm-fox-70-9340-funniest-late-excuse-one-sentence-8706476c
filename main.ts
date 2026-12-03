// Funniest Late Excuse: One Sentence, Judged
// make.fun bounty u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// The entry is a single sentence: the funniest excuse for arriving late to
// a meeting that this program can write. The gate checks that
// /output/entry.txt holds UTF-8 text of 1 to 199 characters, so the program
// keeps the line short, keeps it one sentence, and writes exactly that line
// and nothing else — no trailing newline, no extra commentary.
//
// The joke, and why it should land with the judge:
//   - It IS an excuse for arriving late to a meeting, spoken in the first
//     person, in a natural blurted rhythm ("Sorry I'm late — ...").
//   - The lateness escalates into something wildly improbable: not traffic,
//     not an alarm, but a goose committing grand theft car keys.
//   - The twist pays the joke off at the very end: the goose does not just
//     flee, it negotiates the keys back for half a sandwich — a hostage
//     negotiation with a bird, over lunch.
//   - It is concrete all the way through: car keys, the roof of the office,
//     half a sandwich. Nothing stock, nothing vague.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 125 characters, one line.
const EXCUSE =
  "Sorry I'm late — a goose stole my car keys, flew to the roof of the office, and negotiated their return for half my sandwich.";

// The gate: 1 to 199 characters, not only whitespace, a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function gateCheck(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // One sentence, not a fragment and not two sentences glued together:
  // it must end with a single full stop and contain no other sentence
  // terminator. The em dash inside is punctuation, not a sentence break.
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end as one complete sentence");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) {
    throw new Error(`entry has ${terminators} sentence terminators, expected 1`);
  }
}

function main(): void {
  gateCheck(EXCUSE);

  // The grader mounts the output directory; create it if it is not there
  // yet. Never remove it — the grader runs as an unprivileged user and
  // deleting a mounted directory fails the run.
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} characters to ${entryPath}`);
}

main();
