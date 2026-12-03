import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tmxHandler = new Hono().get(
  '/tmx/v1/corporate-events',
  sValidator(
    'query',
    type({
      'date?': 'string',
      'date.any_of?': 'string',
      'date.gt?': 'string',
      'date.gte?': 'string',
      'date.lt?': 'string',
      'date.lte?': 'string',
      'type?': 'string',
      'type.any_of?': 'string',
      'type.gt?': 'string',
      'type.gte?': 'string',
      'type.lt?': 'string',
      'type.lte?': 'string',
      'status?': 'string',
      'status.any_of?': 'string',
      'status.gt?': 'string',
      'status.gte?': 'string',
      'status.lt?': 'string',
      'status.lte?': 'string',
      'ticker?': 'string',
      'ticker.any_of?': 'string',
      'ticker.gt?': 'string',
      'ticker.gte?': 'string',
      'ticker.lt?': 'string',
      'ticker.lte?': 'string',
      'isin?': 'string',
      'isin.any_of?': 'string',
      'isin.gt?': 'string',
      'isin.gte?': 'string',
      'isin.lt?': 'string',
      'isin.lte?': 'string',
      'trading_venue?': 'string',
      'trading_venue.any_of?': 'string',
      'trading_venue.gt?': 'string',
      'trading_venue.gte?': 'string',
      'trading_venue.lt?': 'string',
      'trading_venue.lte?': 'string',
      'tmx_company_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.gt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.lt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_company_id.lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tmx_record_id?': 'string',
      'tmx_record_id.any_of?': 'string',
      'tmx_record_id.gt?': 'string',
      'tmx_record_id.gte?': 'string',
      'tmx_record_id.lt?': 'string',
      'tmx_record_id.lte?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'sort?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
