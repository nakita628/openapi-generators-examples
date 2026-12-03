import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, HistoricalListingSchema } from '../components'

export const historyHandler = new Hono()
  .get(
    '/history/car/uk/:vrm',
    describeRoute({
      description:
        'The history API returns online listing history for a car identified by its VRM. History listings are sorted in the descending order of the listing date / last seen date',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(HistoricalListingSchema)) } },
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
    validator('param', v.object({ vrm: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          api_key: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          include_duplicates: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort_order: v.picklist(['asc', 'desc', 'ASC', 'DESC']),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(HistoricalListingSchema)) } },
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
    validator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
    validator(
      'query',
      v.partial(
        v.object({
          api_key: v.string(),
          fields: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          include_duplicates: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort_order: v.picklist(['asc', 'desc', 'ASC', 'DESC']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
