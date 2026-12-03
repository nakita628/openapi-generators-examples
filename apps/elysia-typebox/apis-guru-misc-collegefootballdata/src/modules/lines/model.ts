import { t, type UnwrapSchema } from 'elysia'
import { GameLinesSchema } from '../../components/schemas'

export const LinesModel = {
  getLinesQuery: t.Object({
    gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    year: t.Optional(t.Integer({ minimum: 2013, maximum: 9007199254740991 })),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    seasonType: t.Optional(t.String({ default: 'regular' })),
    team: t.Optional(t.String()),
    home: t.Optional(t.String()),
    away: t.Optional(t.String()),
    conference: t.Optional(t.String()),
  }),
  getLinesResponse200: t.Array(GameLinesSchema),
} as const

export type LinesModel = { [k in keyof typeof LinesModel]: UnwrapSchema<(typeof LinesModel)[k]> }
