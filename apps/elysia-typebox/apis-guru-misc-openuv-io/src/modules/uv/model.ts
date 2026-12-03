import { t, type UnwrapSchema } from 'elysia'

export const UvModel = {
  getUvQuery: t.Object({
    lat: t.Number({ example: 78.67, description: 'latitude, from -90.00 to 90.00' }),
    lng: t.Number({ example: 115.67, description: 'longitude, from -180.00 to 180.00' }),
    alt: t.Optional(
      t.Number({
        example: 1050,
        description:
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
      }),
    ),
    ozone: t.Optional(
      t.Number({
        example: 304.5,
        description:
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
      }),
    ),
    dt: t.Optional(
      t.Date({
        example: '2018-02-04T04:39:06.467Z',
        description:
          'UTC datetime in ISO-8601 format, now by default. Use that parameter to get UV Index Forecast for any point in time.',
      }),
    ),
  }),
  getUvHeaders: t.Object({
    'x-access-token': t.String({
      title: 'x-access-token',
      description: 'This header is used to send data that contains your OpenUV API key',
    }),
  }),
} as const

export type UvModel = { [k in keyof typeof UvModel]: UnwrapSchema<(typeof UvModel)[k]> }
