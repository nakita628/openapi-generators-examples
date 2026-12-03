import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const LiveboxscoresModel = {
  LegacyBoxScoresLiveParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  LegacyBoxScoresLiveResponse200: t.Array(BoxScoreSchema),
} as const

export type LiveboxscoresModel = {
  [k in keyof typeof LiveboxscoresModel]: UnwrapSchema<(typeof LiveboxscoresModel)[k]>
}
