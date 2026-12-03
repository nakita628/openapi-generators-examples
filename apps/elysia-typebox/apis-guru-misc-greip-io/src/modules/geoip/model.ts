import { t, type UnwrapSchema } from 'elysia'

export const GeoipModel = {
  getGeoIPQuery: t.Object({
    key: t.String({
      externalDocs: {
        description: 'Greip API - Authentication',
        url: 'https://docs.greip.io/get-started/authentication',
      },
      example: '2517bc4fc3f790e8f09bc808bb63b899',
    }),
    params: t.Optional(
      t.String({
        externalDocs: {
          description: 'Greip API - Custom Modules Response',
          url: 'https://docs.greip.io/options/custom-modules-response',
        },
        example: 'currency',
      }),
    ),
    lang: t.Optional(
      t.String({
        externalDocs: {
          description: 'Greip API - Localization',
          url: 'https://docs.greip.io/options/localization',
        },
        example: 'AR',
      }),
    ),
    format: t.Optional(
      t.String({
        externalDocs: {
          description: 'Greip API - Response Format',
          url: 'https://docs.greip.io/options/response-format',
        },
        example: 'XML',
      }),
    ),
  }),
} as const

export type GeoipModel = { [k in keyof typeof GeoipModel]: UnwrapSchema<(typeof GeoipModel)[k]> }
