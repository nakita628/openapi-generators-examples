import { t, type UnwrapSchema } from 'elysia'

export const ProtectionModel = {
  getProtectionQuery: t.Object({
    lat: t.Number({ example: 78.67, description: 'latitude, from -90.00 to 90.00' }),
    lng: t.Number({ example: 115.67, description: 'longitude, from -180.00 to 180.00' }),
    from: t.Number({
      example: 2.5,
      description: 'UV Index from value for protection datetime lookup. From 0 to 40.',
    }),
    to: t.Number({
      example: 3.6,
      description: 'UV Index to value for protection datetime lookup. From 0 to 40.',
    }),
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
  }),
  getProtectionHeaders: t.Object({
    'x-access-token': t.String({
      title: 'x-access-token',
      description: 'This header is used to send data that contains your OpenUV API key',
    }),
  }),
} as const

export type ProtectionModel = {
  [k in keyof typeof ProtectionModel]: UnwrapSchema<(typeof ProtectionModel)[k]>
}
