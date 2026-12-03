import { t, type UnwrapSchema } from 'elysia'

export const ReferencesModel = {
  ReferencesAircraftByAircraftCodeGetParams: t.Object({
    aircraftCode: t.String({ default: '33P' }),
  }),
  ReferencesAircraftByAircraftCodeGetQuery: t.Object({
    limit: t.Optional(t.String({ default: '20' })),
    offset: t.Optional(t.String({ default: '0' })),
  }),
  ReferencesAircraftByAircraftCodeGetHeaders: t.Object({ accept: t.String() }),
  ReferencesAircraftByAircraftCodeGetResponse200: t.Object({}),
  ReferencesAirlinesByAirlineCodeGetParams: t.Object({ airlineCode: t.String({ default: 'LH' }) }),
  ReferencesAirlinesByAirlineCodeGetQuery: t.Object({
    limit: t.Optional(t.String({ default: '20' })),
    offset: t.Optional(t.String({ default: '0' })),
  }),
  ReferencesAirlinesByAirlineCodeGetHeaders: t.Object({ accept: t.String() }),
  ReferencesAirlinesByAirlineCodeGetResponse200: t.Object({}),
  ReferencesAirportsByAirportCodeGetParams: t.Object({ airportCode: t.String({ default: 'TXL' }) }),
  ReferencesAirportsByAirportCodeGetQuery: t.Object({
    lang: t.Optional(t.String()),
    limit: t.Optional(t.String({ default: '20' })),
    offset: t.Optional(t.String({ default: '0' })),
    LHoperated: t.Optional(t.Boolean()),
  }),
  ReferencesAirportsByAirportCodeGetHeaders: t.Object({ accept: t.String() }),
  ReferencesCitiesByCityCodeGetParams: t.Object({ cityCode: t.String({ default: 'BER' }) }),
  ReferencesCitiesByCityCodeGetQuery: t.Object({
    lang: t.Optional(t.String()),
    limit: t.Optional(t.String({ default: '20' })),
    offset: t.Optional(t.String({ default: '0' })),
  }),
  ReferencesCitiesByCityCodeGetHeaders: t.Object({ accept: t.String() }),
  ReferencesCitiesByCityCodeGetResponse200: t.Object({}),
  ReferencesCountriesByCountryCodeGetParams: t.Object({ countryCode: t.String({ default: 'DK' }) }),
  ReferencesCountriesByCountryCodeGetQuery: t.Object({
    lang: t.Optional(t.String()),
    limit: t.Optional(t.String({ default: '20' })),
    offset: t.Optional(t.String({ default: '0' })),
  }),
  ReferencesCountriesByCountryCodeGetHeaders: t.Object({ accept: t.String() }),
  ReferencesCountriesByCountryCodeGetResponse200: t.Object({}),
} as const

export type ReferencesModel = {
  [k in keyof typeof ReferencesModel]: UnwrapSchema<(typeof ReferencesModel)[k]>
}
