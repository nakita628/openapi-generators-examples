import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, HistoricalListingSchema } from '../components'

export const historyHandler = new Hono()
  .get(
    '/history/car/uk/:vrm',
    describeRoute({
      description:
        'The history API returns online listing history for a car identified by its VRM. History listings are sorted in the descending order of the listing date / last seen date',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(HistoricalListingSchema).array()) },
          },
          description: 'Online listing history for the given vrm',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Get a cars online listing history',
      tags: ['Cars History API'],
    }),
    validator('param', type({ vrm: 'string' })),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include_duplicates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/car/:vin',
    describeRoute({
      description:
        'The history API returns online listing history for a car identified by its VIN. History listings are sorted in the descending order of the listing date / last seen date',
      operationId: 'getCarHistory',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(HistoricalListingSchema).array()) },
          },
          description: 'Online listing history for the given vin',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Get a cars online listing history',
      tags: ['Cars History API'],
    }),
    validator(
      'param',
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
      }),
    ),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'fields?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include_duplicates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
