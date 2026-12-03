import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const BoxscoresdeltaModel = {
  LegacyBoxScoresDeltaParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    minutes: t.String(),
  }),
  LegacyBoxScoresDeltaResponse200: t.Array(BoxScoreSchema),
} as const

export type BoxscoresdeltaModel = {
  [k in keyof typeof BoxscoresdeltaModel]: UnwrapSchema<(typeof BoxscoresdeltaModel)[k]>
}
