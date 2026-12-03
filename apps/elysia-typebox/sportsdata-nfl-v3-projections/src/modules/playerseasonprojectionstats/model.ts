import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'

export const PlayerseasonprojectionstatsModel = {
  ProjectedPlayerSeasonStatsWAdpParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  ProjectedPlayerSeasonStatsWAdpResponse200: t.Array(PlayerSeasonProjectionSchema),
} as const

export type PlayerseasonprojectionstatsModel = {
  [k in keyof typeof PlayerseasonprojectionstatsModel]: UnwrapSchema<
    (typeof PlayerseasonprojectionstatsModel)[k]
  >
}
