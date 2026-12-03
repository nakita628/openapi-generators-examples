import { t, type UnwrapSchema } from 'elysia'

export const Boxscorev3Model = {
  BoxScoreVParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    hometeam: t.String(),
  }),
} as const

export type Boxscorev3Model = {
  [k in keyof typeof Boxscorev3Model]: UnwrapSchema<(typeof Boxscorev3Model)[k]>
}
