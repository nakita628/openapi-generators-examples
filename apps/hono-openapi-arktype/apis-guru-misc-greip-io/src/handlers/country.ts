import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({
      key: 'string',
      CountryCode: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
