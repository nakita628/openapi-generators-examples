import { t, type UnwrapSchema } from 'elysia'

export const DaystosellModel = {
  daysToSell_daysToSell_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type DaystosellModel = {
  [k in keyof typeof DaystosellModel]: UnwrapSchema<(typeof DaystosellModel)[k]>
}
