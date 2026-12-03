import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const matchHandler = new Hono().post(
  '/match',
  sValidator(
    'query',
    type({
      'gps_accuracy?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vehicle?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
