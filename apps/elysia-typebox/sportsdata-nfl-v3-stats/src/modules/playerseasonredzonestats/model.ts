import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonRedZoneSchema } from '../../components/schemas'

export const PlayerseasonredzonestatsModel = {
  PlayerSeasonRedZoneStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerSeasonRedZoneStatsResponse200: t.Array(PlayerSeasonRedZoneSchema),
} as const

export type PlayerseasonredzonestatsModel = {
  [k in keyof typeof PlayerseasonredzonestatsModel]: UnwrapSchema<
    (typeof PlayerseasonredzonestatsModel)[k]
  >
}
