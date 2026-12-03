import { t, type UnwrapSchema } from 'elysia'

export const PlayergamestatsbyplayerModel = {
  PlayerGameStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
    playerid: t.String(),
  }),
} as const

export type PlayergamestatsbyplayerModel = {
  [k in keyof typeof PlayergamestatsbyplayerModel]: UnwrapSchema<
    (typeof PlayergamestatsbyplayerModel)[k]
  >
}
