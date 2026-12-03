import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const geoIpHandler = new Hono().get(
  '/GeoIP',
  describeRoute({
    description: 'GeoIP endpoint: Returns the geolocation data of the visitor.',
    externalDocs: {
      description: 'Greip API - Retrieve Visitor Info',
      url: 'https://docs.greip.io/methods/retrieve-visitor-info',
    },
    responses: {
      '200': { description: 'OK' },
      '400': { description: 'Bad Request' },
      '500': { description: 'Internal Server Error' },
    },
  }),
  validator(
    'query',
    type({ key: 'string', 'params?': 'string', 'lang?': 'string', 'format?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
