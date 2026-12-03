import { t, type UnwrapSchema } from 'elysia'

export const RegionsalesModel = {
  getDealerSales_regionSales_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.String({ title: 'Regionname' }),
    month: t.Date({ title: 'Month' }),
  }),
} as const

export type RegionsalesModel = {
  [k in keyof typeof RegionsalesModel]: UnwrapSchema<(typeof RegionsalesModel)[k]>
}
