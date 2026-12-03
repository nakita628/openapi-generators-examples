import { t, type UnwrapSchema } from 'elysia'

export const GetregionbrandmarketshareModel = {
  getRegionBrandMarketShare_getRegionBrandMarketShare_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type GetregionbrandmarketshareModel = {
  [k in keyof typeof GetregionbrandmarketshareModel]: UnwrapSchema<
    (typeof GetregionbrandmarketshareModel)[k]
  >
}
