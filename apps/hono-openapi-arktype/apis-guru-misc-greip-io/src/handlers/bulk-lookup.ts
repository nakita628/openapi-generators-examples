import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const bulkLookupHandler = new Hono().get(
  '/BulkLookup',
  describeRoute({
    description: 'BulkLookup endpoint: Returns the geolocation data of multiple IP Addresses.',
    externalDocs: {
      description: 'Greip API - Bulk Lookup',
      url: 'https://docs.greip.io/methods/bulk-lookup',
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
      ips: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
