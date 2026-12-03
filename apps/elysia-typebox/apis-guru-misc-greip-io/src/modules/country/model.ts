import { t, type UnwrapSchema } from 'elysia'

export const CountryModel = {
  getCountryQuery: t.Object({
    key: t.String({
      externalDocs: {
        description: 'Greip API - Authentication',
        url: 'https://docs.greip.io/get-started/authentication',
      },
      example: '2517bc4fc3f790e8f09bc808bb63b899',
    }),
    CountryCode: t.String({ example: 'PS' }),
    params: t.Optional(
      t.String({
        externalDocs: {
          description: 'Greip API - Country - Possible Param',
          url: 'https://docs.greip.io/methods/country-data-api#possible-param',
        },
        example: 'language',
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

export type CountryModel = {
  [k in keyof typeof CountryModel]: UnwrapSchema<(typeof CountryModel)[k]>
}
