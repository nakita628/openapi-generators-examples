import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const ipLookupHandler = new Hono().get(
  '/IPLookup',
  describeRoute({
    description: 'IPLookup endpoint: Returns the geolocation data of a specific IP Address.',
    externalDocs: {
      description: 'Greip API - Lookup IP Address',
      url: 'https://docs.greip.io/methods/lookup-ip-address',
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
      ip: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
