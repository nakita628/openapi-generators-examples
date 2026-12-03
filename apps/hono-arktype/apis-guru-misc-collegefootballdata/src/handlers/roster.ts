import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rosterHandler = new Hono().get(
  '/roster',
  sValidator(
    'query',
    type({
      'team?': 'string',
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2009'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
