import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, HistoricalListingSchema } from '../components'

export const historyHandler = new Hono()
  .get(
    '/history/car/uk/:vrm',
    describeRoute({
      description:
        'The history API returns online listing history for a car identified by its VRM. History listings are sorted in the descending order of the listing date / last seen date',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(HistoricalListingSchema)) } },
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
    validator('param', z.object({ vrm: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_duplicates: z.stringbool().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(HistoricalListingSchema)) } },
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
    validator('param', z.object({ vin: z.string().min(10) })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_duplicates: z.stringbool().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
