import { t, type UnwrapSchema } from 'elysia'
import { MetaSchema, TransactionPricingPreviewResponseSchema } from '../../components/schemas'

export const PricingPreviewModel = {
  previewPricesResponse200: t.Object({
    data: TransactionPricingPreviewResponseSchema,
    meta: MetaSchema,
  }),
} as const

export type PricingPreviewModel = {
  [k in keyof typeof PricingPreviewModel]: UnwrapSchema<(typeof PricingPreviewModel)[k]>
}
