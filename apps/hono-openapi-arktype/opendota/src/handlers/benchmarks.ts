import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      hero_id: 'string',
      'bracket?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'role?': "'core' | 'support'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
