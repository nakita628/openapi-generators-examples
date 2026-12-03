import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonRedZoneSchema } from '../../components/schemas'

export const PlayerseasonredzoneinsidetenstatsModel = {
  PlayerSeasonRedZoneStatsInsideTenParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerSeasonRedZoneStatsInsideTenResponse200: t.Array(PlayerSeasonRedZoneSchema),
} as const

export type PlayerseasonredzoneinsidetenstatsModel = {
  [k in keyof typeof PlayerseasonredzoneinsidetenstatsModel]: UnwrapSchema<
    (typeof PlayerseasonredzoneinsidetenstatsModel)[k]
  >
}
