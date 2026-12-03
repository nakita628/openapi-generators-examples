import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonhomestatsModel = {
  PlayerSeasonHomeStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerSeasonHomeStatsResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonhomestatsModel = {
  [k in keyof typeof PlayerseasonhomestatsModel]: UnwrapSchema<
    (typeof PlayerseasonhomestatsModel)[k]
  >
}
