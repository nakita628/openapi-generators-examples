import { t, type UnwrapSchema } from 'elysia'

export const PlayerseasonstatsbyplayerModel = {
  PlayerSeasonStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    playerid: t.String(),
  }),
} as const

export type PlayerseasonstatsbyplayerModel = {
  [k in keyof typeof PlayerseasonstatsbyplayerModel]: UnwrapSchema<
    (typeof PlayerseasonstatsbyplayerModel)[k]
  >
}
