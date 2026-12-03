import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recordsHandler = new Hono().get(
  '/records',
  sValidator(
    'query',
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1869'),
      'team?': 'string',
      'conference?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
