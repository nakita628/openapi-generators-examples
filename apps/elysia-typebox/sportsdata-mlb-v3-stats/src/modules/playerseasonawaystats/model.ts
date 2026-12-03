import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonawaystatsModel = {
  PlayerSeasonAwayStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerSeasonAwayStatsResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonawaystatsModel = {
  [k in keyof typeof PlayerseasonawaystatsModel]: UnwrapSchema<
    (typeof PlayerseasonawaystatsModel)[k]
  >
}
