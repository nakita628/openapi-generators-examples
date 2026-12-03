import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const genresHandler = new Hono().get(
  '/genres',
  sValidator(
    'query',
    type({
      'top_level_only?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  ),
  sValidator('header', type({ 'x-listenapi-key': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
