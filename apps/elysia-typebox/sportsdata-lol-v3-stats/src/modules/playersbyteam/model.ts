import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const PlayersbyteamModel = {
  PlayersByTeamParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    teamid: t.String(),
  }),
  PlayersByTeamResponse200: t.Array(PlayerSchema),
} as const

export type PlayersbyteamModel = {
  [k in keyof typeof PlayersbyteamModel]: UnwrapSchema<(typeof PlayersbyteamModel)[k]>
}
