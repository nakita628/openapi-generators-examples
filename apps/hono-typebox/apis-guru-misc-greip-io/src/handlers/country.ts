import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const countryHandler = new Hono().get(
  '/Country',
  tbValidator(
    'query',
    Type.Object({
      key: Type.String({
        examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
        externalDocs: {
          description: 'Greip API - Authentication',
          url: 'https://docs.greip.io/get-started/authentication',
        },
      }),
      CountryCode: Type.String({ examples: ['PS'] }),
      params: Type.Optional(
        Type.String({
          examples: ['language'],
          externalDocs: {
            description: 'Greip API - Country - Possible Param',
            url: 'https://docs.greip.io/methods/country-data-api#possible-param',
          },
        }),
      ),
      lang: Type.Optional(
        Type.String({
          examples: ['AR'],
          externalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        }),
      ),
      format: Type.Optional(
        Type.String({
          examples: ['XML'],
          externalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
