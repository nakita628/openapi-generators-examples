import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getCountriesQuery: t.Object({
    marketId: t.String(),
    regionTypeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    regionName: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['key', 'label'], { default: 'key' })),
    order: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: 'ascending' })),
  }),
  getCountryParams: t.Object({ countryKey: t.String() }),
  getCountryQuery: t.Object({
    marketId: t.String(),
    sort: t.Optional(t.UnionEnum(['key', 'label'], { default: 'key' })),
    order: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: 'ascending' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
