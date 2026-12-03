import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      address: z.string().exactOptional(),
      'house-number': z.string().exactOptional(),
      street: z.string().exactOptional(),
      city: z.string().exactOptional(),
      county: z.string().exactOptional(),
      state: z.string().exactOptional(),
      'postal-code': z.string().exactOptional(),
      'country-code': z.string().exactOptional(),
      'language-code': z.string().default('en').exactOptional(),
      'fuzzy-search': z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
