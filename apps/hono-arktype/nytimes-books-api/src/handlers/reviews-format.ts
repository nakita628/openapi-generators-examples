import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reviewsFormatHandler = new Hono().get(
  '/reviews.:format',
  sValidator('param', type({ format: "'json' | 'jsonp'" })),
  sValidator(
    'query',
    type({
      'isbn?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'title?': 'string',
      'author?': 'string',
      'api-key?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
