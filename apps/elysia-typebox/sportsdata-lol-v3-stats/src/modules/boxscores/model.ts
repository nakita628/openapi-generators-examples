import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const BoxscoresModel = {
  BoxScoresByDateParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
  }),
  BoxScoresByDateResponse200: t.Array(BoxScoreSchema),
} as const

export type BoxscoresModel = {
  [k in keyof typeof BoxscoresModel]: UnwrapSchema<(typeof BoxscoresModel)[k]>
}
