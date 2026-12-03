import { t, type UnwrapSchema } from 'elysia'

export const GameModel = {
  getAdvancedBoxScoreQuery: t.Object({ gameId: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type GameModel = { [k in keyof typeof GameModel]: UnwrapSchema<(typeof GameModel)[k]> }
