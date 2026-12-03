import { t, type UnwrapSchema } from 'elysia'
import { ScoreSchema } from '../../components/schemas'

export const ScoresbydateModel = {
  ScoresByDateParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
  }),
  ScoresByDateResponse200: t.Array(ScoreSchema),
} as const

export type ScoresbydateModel = {
  [k in keyof typeof ScoresbydateModel]: UnwrapSchema<(typeof ScoresbydateModel)[k]>
}
