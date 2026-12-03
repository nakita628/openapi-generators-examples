import { t, type UnwrapSchema } from 'elysia'
import { RankingWeekSchema } from '../../components/schemas'

export const RankingsModel = {
  getRankingsQuery: t.Object({
    year: t.Integer({ minimum: 1936, maximum: 9007199254740991 }),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    seasonType: t.Optional(t.String({ default: 'regular' })),
  }),
  getRankingsResponse200: t.Array(RankingWeekSchema),
} as const

export type RankingsModel = {
  [k in keyof typeof RankingsModel]: UnwrapSchema<(typeof RankingsModel)[k]>
}
