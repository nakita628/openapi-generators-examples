import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

export const rateHandler = new Hono().get(
  '/rate',
  sValidator(
    'query',
    type({
      from: CurrencySchema,
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      to: CurrencySchema,
    }),
  ),
  sValidator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
