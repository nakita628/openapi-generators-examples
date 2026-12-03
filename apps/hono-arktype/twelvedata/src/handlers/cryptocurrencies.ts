import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormatEnumSchema } from '../components'

export const cryptocurrenciesHandler = new Hono().get(
  '/cryptocurrencies',
  sValidator(
    'query',
    type({
      'symbol?': 'string',
      'exchange?': 'string',
      'currency_base?': 'string',
      'currency_quote?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
