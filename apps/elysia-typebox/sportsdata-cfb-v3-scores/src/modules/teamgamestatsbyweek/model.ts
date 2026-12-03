import { t, type UnwrapSchema } from 'elysia'
import { TeamGameSchema } from '../../components/schemas'

export const TeamgamestatsbyweekModel = {
  TeamGameStatsByWeekParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  TeamGameStatsByWeekResponse200: t.Array(TeamGameSchema),
} as const

export type TeamgamestatsbyweekModel = {
  [k in keyof typeof TeamgamestatsbyweekModel]: UnwrapSchema<(typeof TeamgamestatsbyweekModel)[k]>
}
