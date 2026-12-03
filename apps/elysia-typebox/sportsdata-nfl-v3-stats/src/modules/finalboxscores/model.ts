import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const FinalboxscoresModel = {
  LegacyBoxScoresFinalParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
  LegacyBoxScoresFinalResponse200: t.Array(BoxScoreSchema),
} as const

export type FinalboxscoresModel = {
  [k in keyof typeof FinalboxscoresModel]: UnwrapSchema<(typeof FinalboxscoresModel)[k]>
}
