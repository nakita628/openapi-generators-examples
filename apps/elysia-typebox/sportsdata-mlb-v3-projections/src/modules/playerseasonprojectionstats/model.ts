import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'

export const PlayerseasonprojectionstatsModel = {
  ProjectedPlayerSeasonStatsWithAdpParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  ProjectedPlayerSeasonStatsWithAdpResponse200: t.Array(PlayerSeasonProjectionSchema),
} as const

export type PlayerseasonprojectionstatsModel = {
  [k in keyof typeof PlayerseasonprojectionstatsModel]: UnwrapSchema<
    (typeof PlayerseasonprojectionstatsModel)[k]
  >
}
