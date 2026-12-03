import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EndpointEnumSchema } from '../components'

export const lastChangeHandler = new Hono().get(
  '/last_change/:endpoint',
  sValidator('param', type({ endpoint: EndpointEnumSchema })),
  sValidator(
    'query',
    type({
      'start_date?': 'string',
      'symbol?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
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
