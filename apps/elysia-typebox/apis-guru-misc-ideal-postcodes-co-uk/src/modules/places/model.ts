import { t, type UnwrapSchema } from 'elysia'

export const PlacesModel = {
  FindPlaceQuery: t.Object({
    api_key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    query: t.Optional(t.String()),
    country_iso: t.Optional(
      t.String({
        example: 'GBR',
        title: 'Country',
        description:
          'Filter by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nFilter by multiple countries with a comma separated list. E.g. `GBR,IRL`',
      }),
    ),
    bias_country_iso: t.Optional(
      t.String({
        example: 'GBR',
        title: 'Country',
        description:
          'Bias by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nBias by multiple countries with a comma separated list. E.g. `GBR,IRL`',
      }),
    ),
    bias_lonlat: t.Optional(
      t.String({
        example: '-2.095,57.15,100',
        title: 'Bias Lon/Lat',
        description:
          'Bias search to a geospatial circle determined by an origin and radius in meters. Max radius is `50000`.  Uses the format bias_lonlat=[longitude],[latitude],[radius in metres] Only one geospatial bias may be provided',
      }),
    ),
    bias_ip: t.Optional(
      t.Literal('true', {
        example: 'true',
        title: 'Bias query by Geolocation of IP',
        description:
          'Biases search based on approximate geolocation of IP address.\nSet `bias_ip=true` to enable.',
      }),
    ),
  }),
  ResolvePlaceParams: t.Object({ place: t.String() }),
  ResolvePlaceQuery: t.Object({
    api_key: t.Optional(
      t.String({
        example: 'ak_test',
        title: 'API Key',
        description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
      }),
    ),
  }),
} as const

export type PlacesModel = { [k in keyof typeof PlacesModel]: UnwrapSchema<(typeof PlacesModel)[k]> }
