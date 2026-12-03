import { t, type UnwrapSchema } from 'elysia'

export const SalepricehistogramModel = {
  getModelSaleBuckets_salePriceHistogram_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    modelName: t.String({ title: 'Modelname' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type SalepricehistogramModel = {
  [k in keyof typeof SalepricehistogramModel]: UnwrapSchema<(typeof SalepricehistogramModel)[k]>
}
