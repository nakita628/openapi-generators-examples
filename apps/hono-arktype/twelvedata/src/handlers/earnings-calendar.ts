import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormatEnumSchema } from '../components'

export const earningsCalendarHandler = new Hono().get(
  '/earnings_calendar',
  sValidator(
    'query',
    type({
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'dp?': type('string')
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
