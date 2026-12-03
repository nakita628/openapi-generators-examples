import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'

export const PlayerseasonprojectionstatsbyteamModel = {
  ProjectedPlayerSeasonStatsByTeamWAdpParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    team: t.String(),
  }),
  ProjectedPlayerSeasonStatsByTeamWAdpResponse200: t.Array(PlayerSeasonProjectionSchema),
} as const

export type PlayerseasonprojectionstatsbyteamModel = {
  [k in keyof typeof PlayerseasonprojectionstatsbyteamModel]: UnwrapSchema<
    (typeof PlayerseasonprojectionstatsbyteamModel)[k]
  >
}
