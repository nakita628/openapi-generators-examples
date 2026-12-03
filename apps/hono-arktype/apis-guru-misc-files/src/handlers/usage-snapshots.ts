import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usageSnapshotsHandler = new Hono().get(
  '/usage_snapshots',
  sValidator(
    'query',
    type({
      'cursor?': 'string',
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
