import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      address: v.optional(v.string()),
      'house-number': v.optional(v.string()),
      street: v.optional(v.string()),
      city: v.optional(v.string()),
      county: v.optional(v.string()),
      state: v.optional(v.string()),
      'postal-code': v.optional(v.string()),
      'country-code': v.optional(v.string()),
      'language-code': v.optional(v.string(), 'en'),
      'fuzzy-search': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
