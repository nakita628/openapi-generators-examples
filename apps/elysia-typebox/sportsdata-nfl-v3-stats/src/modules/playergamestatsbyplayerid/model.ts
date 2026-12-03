import { t, type UnwrapSchema } from 'elysia'

export const PlayergamestatsbyplayeridModel = {
  PlayerGameStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    playerid: t.String(),
  }),
} as const

export type PlayergamestatsbyplayeridModel = {
  [k in keyof typeof PlayergamestatsbyplayeridModel]: UnwrapSchema<
    (typeof PlayergamestatsbyplayeridModel)[k]
  >
}
