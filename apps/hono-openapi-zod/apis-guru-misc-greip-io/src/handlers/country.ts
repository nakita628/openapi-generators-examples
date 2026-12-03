import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const countryHandler = new Hono().get(
  '/Country',
  describeRoute({
    description:
      'Country endpoint: Returns the information of a specific country by passing the `countrCode`.',
    externalDocs: {
      description: 'Greip API - Country Data API',
      url: 'https://docs.greip.io/methods/country-data-api',
    },
    responses: {
      '200': { description: 'OK' },
      '400': { description: 'Bad Request' },
      '500': { description: 'Internal Server Error' },
    },
  }),
  validator(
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
