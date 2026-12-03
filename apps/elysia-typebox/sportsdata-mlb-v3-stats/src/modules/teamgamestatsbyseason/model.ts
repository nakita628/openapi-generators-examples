import { t, type UnwrapSchema } from 'elysia'
import { TeamGameSchema } from '../../components/schemas'

export const TeamgamestatsbyseasonModel = {
  TeamGameLogsBySeasonParams: t.Object({
    format: t.UnionEnum(['JSON', 'XML'], { default: undefined }),
    season: t.String(),
    teamid: t.String(),
    numberofgames: t.String(),
  }),
  TeamGameLogsBySeasonResponse200: t.Array(TeamGameSchema),
} as const

export type TeamgamestatsbyseasonModel = {
  [k in keyof typeof TeamgamestatsbyseasonModel]: UnwrapSchema<
    (typeof TeamgamestatsbyseasonModel)[k]
  >
}
