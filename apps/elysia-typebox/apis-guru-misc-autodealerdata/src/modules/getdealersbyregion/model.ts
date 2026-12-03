import { t, type UnwrapSchema } from 'elysia'

export const GetdealersbyregionModel = {
  getDealers_getDealersByRegion_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
  }),
} as const

export type GetdealersbyregionModel = {
  [k in keyof typeof GetdealersbyregionModel]: UnwrapSchema<(typeof GetdealersbyregionModel)[k]>
}
