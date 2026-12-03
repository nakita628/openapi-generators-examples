import { t, type UnwrapSchema } from 'elysia'
import { TeamGameSchema } from '../../components/schemas'

export const TeamgamestatsModel = {
  TeamGameStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  TeamGameStatsResponse200: t.Array(TeamGameSchema),
} as const

export type TeamgamestatsModel = {
  [k in keyof typeof TeamgamestatsModel]: UnwrapSchema<(typeof TeamgamestatsModel)[k]>
}
