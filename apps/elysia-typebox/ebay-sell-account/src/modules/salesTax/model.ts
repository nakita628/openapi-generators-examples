import { t, type UnwrapSchema } from 'elysia'

export const SalesTaxModel = {
  getSalesTaxesQuery: t.Object({ country_code: t.String() }),
  getSalesTaxParams: t.Object({ countryCode: t.String(), jurisdictionId: t.String() }),
  createOrReplaceSalesTaxParams: t.Object({ countryCode: t.String(), jurisdictionId: t.String() }),
  deleteSalesTaxParams: t.Object({ countryCode: t.String(), jurisdictionId: t.String() }),
} as const

export type SalesTaxModel = {
  [k in keyof typeof SalesTaxModel]: UnwrapSchema<(typeof SalesTaxModel)[k]>
}
