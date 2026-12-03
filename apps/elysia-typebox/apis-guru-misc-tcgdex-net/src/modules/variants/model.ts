import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const VariantsModel = {
  getVariantsResponse200: t.Array(t.String()),
  getVariantsByVariantParams: t.Object({ variant: t.String() }),
  getVariantsByVariantResponse200: t.Array(CardResumeSchema),
} as const

export type VariantsModel = {
  [k in keyof typeof VariantsModel]: UnwrapSchema<(typeof VariantsModel)[k]>
}
