import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'

export const PlayerseasonprojectionstatsModel = {
  ProjectedPlayerSeasonStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  ProjectedPlayerSeasonStatsResponse200: t.Array(PlayerSeasonProjectionSchema),
} as const

export type PlayerseasonprojectionstatsModel = {
  [k in keyof typeof PlayerseasonprojectionstatsModel]: UnwrapSchema<
    (typeof PlayerseasonprojectionstatsModel)[k]
  >
}
