import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TotalSchema } from '../components'

export const statsHandler = new Hono()
  .post(
    '/stats/increment/:field',
    describeRoute({
      description: 'increment a statistics field',
      responses: { default: { description: 'OK' } },
      summary: 'Increments a statistics field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator('param', z.object({ field: z.string() })),
    validator(
      'query',
      z.object({
        appId: z.string(),
        userId: z.string().exactOptional(),
        value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/series/:period/:fields',
    describeRoute({
      description:
        'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
      responses: {
        default: {
          content: { '*/*': { schema: resolver(z.array(z.array(z.object({})))) } },
          description: 'OK',
        },
      },
      summary: 'Return a timeseries for a particular field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator('param', z.object({ period: z.enum(['day', 'month']), fields: z.string() })),
    validator(
      'query',
      z.object({
        start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/total',
    describeRoute({
      responses: {
        default: { content: { '*/*': { schema: resolver(TotalSchema) } }, description: 'OK' },
      },
      summary: 'Returns the total number of events for a particular field.',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator(
      'query',
      z.object({
        fields: z.string(),
        query: z.string().exactOptional(),
        start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
