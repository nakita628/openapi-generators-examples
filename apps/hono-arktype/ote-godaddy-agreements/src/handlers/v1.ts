import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono().get(
  '/v1/agreements',
  sValidator(
    'query',
    type({
      keys: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  sValidator(
    'header',
    type({
      'x-private-label-id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-market-id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
