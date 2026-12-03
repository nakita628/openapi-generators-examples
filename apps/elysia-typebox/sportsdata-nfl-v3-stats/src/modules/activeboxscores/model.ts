import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const ActiveboxscoresModel = {
  LegacyBoxScoresActiveParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
  LegacyBoxScoresActiveResponse200: t.Array(BoxScoreSchema),
} as const

export type ActiveboxscoresModel = {
  [k in keyof typeof ActiveboxscoresModel]: UnwrapSchema<(typeof ActiveboxscoresModel)[k]>
}
