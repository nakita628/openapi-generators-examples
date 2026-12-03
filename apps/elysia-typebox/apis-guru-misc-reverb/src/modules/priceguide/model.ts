import { t, type UnwrapSchema } from 'elysia'

export const PriceguideModel = {
  getPriceguideByIdTransactionsSummaryParams: t.Object({ id: t.String() }),
  getPriceguideByIdTransactionsSummaryQuery: t.Object({
    number_of_months: t.Optional(t.Integer({ maximum: 9007199254740991, default: 3 })),
    condition: t.Optional(t.String({ default: 'used' })),
  }),
} as const

export type PriceguideModel = {
  [k in keyof typeof PriceguideModel]: UnwrapSchema<(typeof PriceguideModel)[k]>
}
