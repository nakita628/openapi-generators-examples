import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GHErrorSchema, GeocodingResponseSchema } from '../components'

export const geocodeHandler = new Hono().get(
  '/geocode',
  describeRoute({
    description:
      '\n### Introduction\n\n![Geocoding Example](./img/geocoding-example.png)\n\n_Geocoding_ describes the process of transforming an textual address representation to a coordinate (`latitude,longitude`).\nFor example the conversion from `Berlin` to `52.5170365,13.3888599`.\n\n_Reverse geocoding_ converts a coordinate to a textual address representation or place name. Find out more about Geocoding itself on [Wikipedia](http://en.wikipedia.org/wiki/Geocoding).\n',
    operationId: 'getGeocode',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GeocodingResponseSchema) } },
        description: 'An array found locations',
        headers: {
          'X-RateLimit-Credits': {
            description:
              'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Limit': {
            description: 'Your current daily credit limit.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'Your remaining credits until the reset.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Reset': {
            description:
              'The number of seconds that you have to wait before a reset of the credit count is done.',
            schema: { type: 'integer' },
          },
        },
      },
      default: {
        content: { 'application/json': { schema: resolver(GHErrorSchema) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Geocoding Endpoint',
    tags: ['Geocoding API'],
  }),
  validator(
    'query',
    type({
      'q?': 'string',
      'locale?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'point?': 'string',
      'provider?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
