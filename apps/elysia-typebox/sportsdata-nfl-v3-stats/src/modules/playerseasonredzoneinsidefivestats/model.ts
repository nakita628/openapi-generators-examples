import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonRedZoneSchema } from '../../components/schemas'

export const PlayerseasonredzoneinsidefivestatsModel = {
  PlayerSeasonRedZoneStatsInsideFiveParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerSeasonRedZoneStatsInsideFiveResponse200: t.Array(PlayerSeasonRedZoneSchema),
} as const

export type PlayerseasonredzoneinsidefivestatsModel = {
  [k in keyof typeof PlayerseasonredzoneinsidefivestatsModel]: UnwrapSchema<
    (typeof PlayerseasonredzoneinsidefivestatsModel)[k]
  >
}
