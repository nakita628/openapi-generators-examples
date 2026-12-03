import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIErrorSchema, GeocodeAddressResponseSchema } from '../components'

export const geocodeAddressHandler = new Hono().get(
  '/geocode-address',
  describeRoute({
    deprecated: false,
    description: 'Geocode an address, partial address or just the name of a place',
    operationId: 'GeocodeAddress',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GeocodeAddressResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Geocode Address',
    tags: ['Geolocation'],
  }),
  validator(
    'query',
    type({
      'address?': 'string',
      'house-number?': 'string',
      'street?': 'string',
      'city?': 'string',
      'county?': 'string',
      'state?': 'string',
      'postal-code?': 'string',
      'country-code?': 'string',
      'language-code?': 'string',
      'fuzzy-search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
