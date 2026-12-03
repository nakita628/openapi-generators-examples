import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormatEnumSchema } from '../components'

export const currencyConversionHandler = new Hono().get(
  '/currency_conversion',
  sValidator(
    'query',
    type({
      symbol: 'string',
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'date?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
