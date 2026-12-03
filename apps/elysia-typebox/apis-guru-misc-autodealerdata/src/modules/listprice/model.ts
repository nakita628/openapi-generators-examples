import { t, type UnwrapSchema } from 'elysia'

export const ListpriceModel = {
  getAvgListPrice_listPrice_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type ListpriceModel = {
  [k in keyof typeof ListpriceModel]: UnwrapSchema<(typeof ListpriceModel)[k]>
}
