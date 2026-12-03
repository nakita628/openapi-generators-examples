import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'

export const PlayergamestatsbyweekModel = {
  PlayerGameStatsByWeekParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  PlayerGameStatsByWeekResponse200: t.Array(PlayerGameSchema),
} as const

export type PlayergamestatsbyweekModel = {
  [k in keyof typeof PlayergamestatsbyweekModel]: UnwrapSchema<
    (typeof PlayergamestatsbyweekModel)[k]
  >
}
