import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonsplitstatsModel = {
  PlayerSeasonSplitStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    split: t.UnionEnum(['L', 'R', 'S'], { default: 'L' }),
  }),
  PlayerSeasonSplitStatsResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonsplitstatsModel = {
  [k in keyof typeof PlayerseasonsplitstatsModel]: UnwrapSchema<
    (typeof PlayerseasonsplitstatsModel)[k]
  >
}
