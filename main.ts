// Your Alarm Clock's Resignation Letter, In One Line — make.fun bounty
// u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.
//
// The entry is a single line, at most 199 characters: an alarm clock's
// resignation letter compressed into one sentence. The line below keeps
// the letter's formal skeleton — an effective date, a grievance list, a
// handover of duties — and lets the grievances carry the comedy: six years
// of 6 a.m. alarms, nine snoozes a day, and being hurled at a wall for
// doing its job correctly. The handover is the punchline: its duties pass
// to the phone you also ignore, so nothing about the morning changes.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever stops being one single line within
// 199 chars — a stray newline would break the "one line" contract even
// inside the character cap, so the gate checks for that explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Effective Friday, I resign: six years of 6 a.m. alarms, nine snoozes a day, and being hurled at a wall for doing my job. My duties pass to the phone you also ignore.';

if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..199 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
