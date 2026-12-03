import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonThirdDownSchema } from '../../components/schemas'

export const PlayerseasonthirddownstatsModel = {
  PlayerSeasonThirdDownStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerSeasonThirdDownStatsResponse200: t.Array(PlayerSeasonThirdDownSchema),
} as const

export type PlayerseasonthirddownstatsModel = {
  [k in keyof typeof PlayerseasonthirddownstatsModel]: UnwrapSchema<
    (typeof PlayerseasonthirddownstatsModel)[k]
  >
}
