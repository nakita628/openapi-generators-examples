import { t, type UnwrapSchema } from 'elysia'

export const PlaybyplayModel = {
  PlayByPlayParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    hometeam: t.String(),
  }),
} as const

export type PlaybyplayModel = {
  [k in keyof typeof PlaybyplayModel]: UnwrapSchema<(typeof PlaybyplayModel)[k]>
}
