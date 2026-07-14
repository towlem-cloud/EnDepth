export const ASSIGNMENT_STORAGE_KEY = "endepth.assignment.v1";

export const COACHING_FOCUS_OPTIONS = [
  "Balanced preparation",
  "Clarify the interpretation",
  "Strengthen textual evidence",
  "Complicate the interpretation",
  "Connect ideas and patterns",
  "Prepare an open discussion question",
];

export const MAX_COACH_TURN_OPTIONS = [4, 6, 8];

export const SHOWCASE_ASSIGNMENT = {
  teacherName: "Morgan Towle",
  courseName: "Minds, Machines, and Morality",
  assignmentTitle: "What Counts as Consciousness?",
  centralQuestion:
    "What should count as consciousness, and what kind of evidence would persuade us that an artificial intelligence genuinely possesses it?",
  sourceTitle: "Turing, Searle, and the Problem of Machine Consciousness",
  sourcePassage:
    "A machine may produce language that appears thoughtful, responsive, and self-aware. But observable performance does not necessarily settle whether the machine understands, experiences, or merely processes symbols according to rules.",
  studentDirections:
    "Develop a provisional answer to the central question. Identify one specific idea or distinction from the assigned material, explain why it matters, acknowledge a complication, and prepare one genuine question for the group.",
  coachingFocus: "Balanced preparation",
  maxCoachTurns: 6,
  evidenceRequirement:
    "Ground your thinking in the assigned passage or another specific course text.",
};

export function normalizeAssignment(value) {
  const candidate = value && typeof value === "object" ? value : {};
  const maxCoachTurns = Number(candidate.maxCoachTurns);
  const coachingFocus = COACHING_FOCUS_OPTIONS.includes(candidate.coachingFocus)
    ? candidate.coachingFocus
    : SHOWCASE_ASSIGNMENT.coachingFocus;

  return {
    ...SHOWCASE_ASSIGNMENT,
    ...Object.fromEntries(
      Object.entries(candidate).filter(([, fieldValue]) => typeof fieldValue === "string")
    ),
    coachingFocus,
    maxCoachTurns: MAX_COACH_TURN_OPTIONS.includes(maxCoachTurns)
      ? maxCoachTurns
      : SHOWCASE_ASSIGNMENT.maxCoachTurns,
  };
}

export function loadAssignmentFromStorage() {
  if (typeof window === "undefined") return SHOWCASE_ASSIGNMENT;
  try {
    const saved = window.localStorage.getItem(ASSIGNMENT_STORAGE_KEY);
    return saved ? normalizeAssignment(JSON.parse(saved)) : SHOWCASE_ASSIGNMENT;
  } catch {
    return SHOWCASE_ASSIGNMENT;
  }
}

export function saveAssignmentToStorage(assignment) {
  const normalized = normalizeAssignment(assignment);
  window.localStorage.setItem(ASSIGNMENT_STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(new CustomEvent("endepth-assignment-updated", { detail: normalized }));
  return normalized;
}
