import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const countryHandler = new Hono().get(
  '/Country',
  sValidator(
    'query',
    z.object({
      key: z
        .string()
        .meta({
          examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
          externalDocs: {
            description: 'Greip API - Authentication',
            url: 'https://docs.greip.io/get-started/authentication',
          },
        }),
      CountryCode: z.string().meta({ examples: ['PS'] }),
      params: z
        .string()
        .meta({
          examples: ['language'],
          externalDocs: {
            description: 'Greip API - Country - Possible Param',
            url: 'https://docs.greip.io/methods/country-data-api#possible-param',
          },
        })
        .exactOptional(),
      lang: z
        .string()
        .meta({
          examples: ['AR'],
          externalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        })
        .exactOptional(),
      format: z
        .string()
        .meta({
          examples: ['XML'],
          externalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
