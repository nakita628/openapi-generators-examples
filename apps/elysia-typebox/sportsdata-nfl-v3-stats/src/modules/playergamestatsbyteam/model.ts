import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'

export const PlayergamestatsbyteamModel = {
  PlayerGameStatsByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    team: t.String(),
  }),
  PlayerGameStatsByTeamResponse200: t.Array(PlayerGameSchema),
} as const

export type PlayergamestatsbyteamModel = {
  [k in keyof typeof PlayergamestatsbyteamModel]: UnwrapSchema<
    (typeof PlayergamestatsbyteamModel)[k]
  >
}
