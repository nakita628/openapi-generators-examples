import { t, type UnwrapSchema } from 'elysia'

export const BoxscoreModel = {
  LegacyBoxScoreParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    hometeam: t.String(),
  }),
} as const

export type BoxscoreModel = {
  [k in keyof typeof BoxscoreModel]: UnwrapSchema<(typeof BoxscoreModel)[k]>
}
