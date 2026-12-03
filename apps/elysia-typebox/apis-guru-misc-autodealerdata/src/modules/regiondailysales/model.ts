import { t, type UnwrapSchema } from 'elysia'

export const RegiondailysalesModel = {
  getDealerSales_regionDailySales_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    brandName: t.String({ title: 'Brandname' }),
    regionName: t.String({ title: 'Regionname' }),
    day: t.Date({ title: 'Day' }),
  }),
} as const

export type RegiondailysalesModel = {
  [k in keyof typeof RegiondailysalesModel]: UnwrapSchema<(typeof RegiondailysalesModel)[k]>
}
