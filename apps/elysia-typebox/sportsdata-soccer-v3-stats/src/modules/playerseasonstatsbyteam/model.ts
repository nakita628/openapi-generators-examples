import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonstatsbyteamModel = {
  PlayerSeasonStatsByTeamParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    roundid: t.String(),
    team: t.String(),
  }),
  PlayerSeasonStatsByTeamResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonstatsbyteamModel = {
  [k in keyof typeof PlayerseasonstatsbyteamModel]: UnwrapSchema<
    (typeof PlayerseasonstatsbyteamModel)[k]
  >
}
