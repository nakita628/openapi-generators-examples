export const CursorExample = {
  summary: 'Used for continued calling with a cursor',
  value: { cursor: 'aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK' },
} as const

export const ResetCursorExample = {
  summary: 'Used for reseting the cursor',
  value: { limit: 100, start_time: '2021-06-11T16:32:50-03:00' },
} as const
