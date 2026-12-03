import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonstatsModel = {
  PlayerSeasonStatsParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    roundid: t.String(),
  }),
  PlayerSeasonStatsResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonstatsModel = {
  [k in keyof typeof PlayerseasonstatsModel]: UnwrapSchema<(typeof PlayerseasonstatsModel)[k]>
}
