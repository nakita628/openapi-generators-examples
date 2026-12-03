import { t, type UnwrapSchema } from 'elysia'

export const GetregionmarketshareModel = {
  getRegionMarketShare_getRegionMarketShare_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type GetregionmarketshareModel = {
  [k in keyof typeof GetregionmarketshareModel]: UnwrapSchema<(typeof GetregionmarketshareModel)[k]>
}
