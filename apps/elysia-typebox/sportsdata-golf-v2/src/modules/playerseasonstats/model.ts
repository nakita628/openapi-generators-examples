import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonstatsModel = {
  PlayerSeasonStatsWWorldGolfRankingsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerSeasonStatsWWorldGolfRankingsResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonstatsModel = {
  [k in keyof typeof PlayerseasonstatsModel]: UnwrapSchema<(typeof PlayerseasonstatsModel)[k]>
}
