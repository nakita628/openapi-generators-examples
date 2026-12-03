import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const anythingHandler = new Hono().post(
  '/anything',
  sValidator(
    'form',
    type({
      client_id: 'string',
      client_secret: 'string',
      'scope?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
