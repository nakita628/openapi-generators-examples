import { t, type UnwrapSchema } from 'elysia'

export const TaxRatesModel = {
  getTaxRates202609TaxRatesQuery: t.Object({
    active: t.Optional(t.Boolean({ example: null })),
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getTaxRates202609TaxRatesTaxRateGroupIdParams: t.Object({
    taxRateGroupId: t.String({ example: null }),
  }),
} as const

export type TaxRatesModel = {
  [k in keyof typeof TaxRatesModel]: UnwrapSchema<(typeof TaxRatesModel)[k]>
}
