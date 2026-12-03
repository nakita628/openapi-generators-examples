import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreV3Schema } from '../../components/schemas'

export const Boxscoresdeltav3Model = {
  BoxScoresDeltaVParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    playerstoinclude: t.UnionEnum(['all', 'fantasy', 'idp'], { default: 'all' }),
    minutes: t.String(),
  }),
  BoxScoresDeltaVResponse200: t.Array(BoxScoreV3Schema),
} as const

export type Boxscoresdeltav3Model = {
  [k in keyof typeof Boxscoresdeltav3Model]: UnwrapSchema<(typeof Boxscoresdeltav3Model)[k]>
}
