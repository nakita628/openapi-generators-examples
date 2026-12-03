import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const BoxscoresdeltaModel = {
  BoxScoresByDateDeltaParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
    minutes: t.String(),
  }),
  BoxScoresByDateDeltaResponse200: t.Array(BoxScoreSchema),
} as const

export type BoxscoresdeltaModel = {
  [k in keyof typeof BoxscoresdeltaModel]: UnwrapSchema<(typeof BoxscoresdeltaModel)[k]>
}
