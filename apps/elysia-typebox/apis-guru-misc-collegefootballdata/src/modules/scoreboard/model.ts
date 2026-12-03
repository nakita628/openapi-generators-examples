import { t, type UnwrapSchema } from 'elysia'
import { ScoreboardGameSchema } from '../../components/schemas'

export const ScoreboardModel = {
  getScoreboardQuery: t.Object({
    classification: t.Optional(t.String()),
    conference: t.Optional(t.String()),
  }),
  getScoreboardResponse200: t.Array(ScoreboardGameSchema),
} as const

export type ScoreboardModel = {
  [k in keyof typeof ScoreboardModel]: UnwrapSchema<(typeof ScoreboardModel)[k]>
}
