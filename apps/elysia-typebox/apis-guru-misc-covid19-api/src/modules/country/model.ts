import { t, type UnwrapSchema } from 'elysia'

export const CountryModel = {
  getLatestCountryDataByNameQuery: t.Object({
    name: t.String(),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getLatestCountryDataByNameResponse200: t.Array(
    t.Object({
      confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      country: t.Optional(t.String()),
      critical: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      lastChange: t.Optional(t.Date()),
      lastUpdate: t.Optional(t.Date()),
      latitude: t.Optional(t.Number({ format: 'float' })),
      longitude: t.Optional(t.Number({ format: 'float' })),
      recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  getLatestAllCountriesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getLatestAllCountriesResponse200: t.Array(
    t.Object({
      confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      country: t.Optional(t.String()),
      critical: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      lastChange: t.Optional(t.Date()),
      lastUpdate: t.Optional(t.Date()),
      latitude: t.Optional(t.Number({ format: 'float' })),
      longitude: t.Optional(t.Number({ format: 'float' })),
      recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  getLatestCountryDataByCodeQuery: t.Object({
    code: t.String(),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getLatestCountryDataByCodeResponse200: t.Array(
    t.Object({
      confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      country: t.Optional(t.String()),
      critical: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      lastChange: t.Optional(t.Date()),
      lastUpdate: t.Optional(t.Date()),
      latitude: t.Optional(t.Number({ format: 'float' })),
      longitude: t.Optional(t.Number({ format: 'float' })),
      recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
} as const

export type CountryModel = {
  [k in keyof typeof CountryModel]: UnwrapSchema<(typeof CountryModel)[k]>
}
