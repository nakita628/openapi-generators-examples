import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const BoxscoresModel = {
  LegacyBoxScoresParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  LegacyBoxScoresResponse200: t.Array(BoxScoreSchema),
} as const

export type BoxscoresModel = {
  [k in keyof typeof BoxscoresModel]: UnwrapSchema<(typeof BoxscoresModel)[k]>
}
