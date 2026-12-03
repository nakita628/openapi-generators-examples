import { t, type UnwrapSchema } from 'elysia'

export const DayssupplyModel = {
  daysSupply_daysSupply_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type DayssupplyModel = {
  [k in keyof typeof DayssupplyModel]: UnwrapSchema<(typeof DayssupplyModel)[k]>
}
