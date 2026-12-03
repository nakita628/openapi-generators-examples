import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'

export const PlayerseasonprojectionstatsbyteamModel = {
  ProjectedPlayerSeasonStatsByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    team: t.String(),
  }),
  ProjectedPlayerSeasonStatsByTeamResponse200: t.Array(PlayerSeasonProjectionSchema),
} as const

export type PlayerseasonprojectionstatsbyteamModel = {
  [k in keyof typeof PlayerseasonprojectionstatsbyteamModel]: UnwrapSchema<
    (typeof PlayerseasonprojectionstatsbyteamModel)[k]
  >
}
