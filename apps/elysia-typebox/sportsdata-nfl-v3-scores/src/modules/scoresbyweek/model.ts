import { t, type UnwrapSchema } from 'elysia'
import { ScoreSchema } from '../../components/schemas'

export const ScoresbyweekModel = {
  ScoresByWeekParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  ScoresByWeekResponse200: t.Array(ScoreSchema),
} as const

export type ScoresbyweekModel = {
  [k in keyof typeof ScoresbyweekModel]: UnwrapSchema<(typeof ScoresbyweekModel)[k]>
}
