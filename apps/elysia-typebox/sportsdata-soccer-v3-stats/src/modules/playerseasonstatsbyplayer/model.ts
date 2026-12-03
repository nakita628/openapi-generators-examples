import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const PlayerseasonstatsbyplayerModel = {
  PlayerSeasonStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    roundid: t.String(),
    playerid: t.String(),
  }),
  PlayerSeasonStatsByPlayerResponse200: t.Array(PlayerSeasonSchema),
} as const

export type PlayerseasonstatsbyplayerModel = {
  [k in keyof typeof PlayerseasonstatsbyplayerModel]: UnwrapSchema<
    (typeof PlayerseasonstatsbyplayerModel)[k]
  >
}
