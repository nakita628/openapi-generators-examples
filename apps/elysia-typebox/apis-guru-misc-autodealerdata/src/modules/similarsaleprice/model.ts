import { t, type UnwrapSchema } from 'elysia'

export const SimilarsalepriceModel = {
  getMarket3_similarSalePrice_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    vin: t.String({ title: 'Vin' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
    daysBack: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Daysback', default: 45 })),
    sameYear: t.Optional(t.Boolean({ title: 'Sameyear', default: false })),
  }),
} as const

export type SimilarsalepriceModel = {
  [k in keyof typeof SimilarsalepriceModel]: UnwrapSchema<(typeof SimilarsalepriceModel)[k]>
}
