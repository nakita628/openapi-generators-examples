import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const benchmarksHandler = new Hono().get(
  '/benchmarks',
  sValidator(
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
