import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonstatsbyplayeridModel = {
  PlayerSeasonStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    playerid: t.String(),
  }),
  PlayerSeasonStatsByPlayerResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonstatsbyplayeridModel = {
  [k in keyof typeof PlayerseasonstatsbyplayeridModel]: UnwrapSchema<
    (typeof PlayerseasonstatsbyplayeridModel)[k]
  >
}
