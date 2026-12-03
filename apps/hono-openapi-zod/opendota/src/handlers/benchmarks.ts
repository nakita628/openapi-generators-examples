import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BenchmarksResponseSchema } from '../components'

export const benchmarksHandler = new Hono().get(
  '/benchmarks',
  describeRoute({
    operationId: 'get_benchmarks',
    summary: 'GET /benchmarks',
    description: 'Benchmarks of average stat values for a hero',
    tags: ['benchmarks'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': { schema: resolver(BenchmarksResponseSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({
      hero_id: z.string(),
      bracket: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      role: z.enum(['core', 'support']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
