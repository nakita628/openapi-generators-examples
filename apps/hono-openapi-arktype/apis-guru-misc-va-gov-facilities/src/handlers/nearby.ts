import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApiErrorSchema, GenericErrorSchema, NearbyResponseSchema } from '../components'

export const nearbyHandler = new Hono().get(
  '/nearby',
  describeRoute({
    description:
      'Retrieve all VA health facilities that are located within a specified drive time from a specified location based on address (`street_address`, `city`, `state`, and `zip`) or coordinates (`lat` and `lng`). Optional filter parameters include `drive_time` and `services[]`. \n\nResults of this operation are paginated. Responses include pagination information in the standard JSON API "links" and "meta" elements. \n\nThe "attributes" element has information about the drive-time band that contains the requested location for each facility in the response. The values of `min_time` and `max_time` are in minutes. For example, a facility returned with a matched `min_time` of 10 and `max_time` of 20 is a 10 to 20 minute drive from the requested location.\n\nTo retrieve full details for nearby facilities, see the documentation for `/facilities?ids`.',
    operationId: 'getNearbyFacilities',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(NearbyResponseSchema) } },
        description: 'Success',
      },
      '400': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Missing Required Or Ambiguous Parameters',
      },
      '401': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Missing API token',
      },
      '403': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Invalid API token',
      },
      '406': {
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
        description: 'Requested format unacceptable',
      },
      '429': {
        content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
        description: 'API rate limit exceeded',
      },
    },
    security: [{ apikey: [] }],
    summary:
      'Retrieve all VA health facilities reachable by driving within the specified time period',
    tags: ['facilities'],
  }),
  validator(
    'query',
    type({
      'street_address?': 'string',
      'city?': 'string',
      'state?': 'string',
      'zip?': type('string').describe('##### or #####-####'),
      'lat?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'lng?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'drive_time?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90'),
      'services[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
