import { t, type UnwrapSchema } from 'elysia'

export const SalepriceModel = {
  getAvgSalePrice_salePrice_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type SalepriceModel = {
  [k in keyof typeof SalepriceModel]: UnwrapSchema<(typeof SalepriceModel)[k]>
}
