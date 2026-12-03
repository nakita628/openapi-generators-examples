import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      hero_id: v.string(),
      bracket: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      role: v.optional(v.picklist(['core', 'support'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
