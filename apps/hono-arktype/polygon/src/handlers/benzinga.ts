import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const benzingaHandler = new Hono()
  .get(
    '/benzinga/v1/analyst-insights',
    sValidator(
      'query',
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'last_updated?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'firm?': 'string',
        'firm.any_of?': 'string',
        'firm.gt?': 'string',
        'firm.gte?': 'string',
        'firm.lt?': 'string',
        'firm.lte?': 'string',
        'rating_action?': 'string',
        'rating_action.any_of?': 'string',
        'rating_action.gt?': 'string',
        'rating_action.gte?': 'string',
        'rating_action.lt?': 'string',
        'rating_action.lte?': 'string',
        'benzinga_firm_id?': 'string',
        'benzinga_firm_id.any_of?': 'string',
        'benzinga_firm_id.gt?': 'string',
        'benzinga_firm_id.gte?': 'string',
        'benzinga_firm_id.lt?': 'string',
        'benzinga_firm_id.lte?': 'string',
        'benzinga_rating_id?': 'string',
        'benzinga_rating_id.any_of?': 'string',
        'benzinga_rating_id.gt?': 'string',
        'benzinga_rating_id.gte?': 'string',
        'benzinga_rating_id.lt?': 'string',
        'benzinga_rating_id.lte?': 'string',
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
  .get(
    '/benzinga/v1/analysts',
    sValidator(
      'query',
      type({
        'benzinga_id?': 'string',
        'benzinga_id.any_of?': 'string',
        'benzinga_id.gt?': 'string',
        'benzinga_id.gte?': 'string',
        'benzinga_id.lt?': 'string',
        'benzinga_id.lte?': 'string',
        'benzinga_firm_id?': 'string',
        'benzinga_firm_id.any_of?': 'string',
        'benzinga_firm_id.gt?': 'string',
        'benzinga_firm_id.gte?': 'string',
        'benzinga_firm_id.lt?': 'string',
        'benzinga_firm_id.lte?': 'string',
        'firm_name?': 'string',
        'firm_name.any_of?': 'string',
        'firm_name.gt?': 'string',
        'firm_name.gte?': 'string',
        'firm_name.lt?': 'string',
        'firm_name.lte?': 'string',
        'full_name?': 'string',
        'full_name.any_of?': 'string',
        'full_name.gt?': 'string',
        'full_name.gte?': 'string',
        'full_name.lt?': 'string',
        'full_name.lte?': 'string',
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
  .get(
    '/benzinga/v1/bulls-bears-say',
    sValidator(
      'query',
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'benzinga_id?': 'string',
        'benzinga_id.any_of?': 'string',
        'benzinga_id.gt?': 'string',
        'benzinga_id.gte?': 'string',
        'benzinga_id.lt?': 'string',
        'benzinga_id.lte?': 'string',
        'last_updated?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5000'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/consensus-ratings/:ticker',
    sValidator('param', type({ ticker: 'string' })),
    sValidator(
      'query',
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/earnings',
    sValidator(
      'query',
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'importance?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.any_of?': 'string',
        'importance.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'last_updated.any_of?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'date_status?': 'string',
        'date_status.any_of?': 'string',
        'date_status.gt?': 'string',
        'date_status.gte?': 'string',
        'date_status.lt?': 'string',
        'date_status.lte?': 'string',
        'eps_surprise_percent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'eps_surprise_percent.any_of?': 'string',
        'eps_surprise_percent.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'eps_surprise_percent.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'eps_surprise_percent.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'eps_surprise_percent.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'revenue_surprise_percent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'revenue_surprise_percent.any_of?': 'string',
        'revenue_surprise_percent.gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'revenue_surprise_percent.gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'revenue_surprise_percent.lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'revenue_surprise_percent.lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.any_of?': 'string',
        'fiscal_year.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_period?': 'string',
        'fiscal_period.any_of?': 'string',
        'fiscal_period.gt?': 'string',
        'fiscal_period.gte?': 'string',
        'fiscal_period.lt?': 'string',
        'fiscal_period.lte?': 'string',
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
  .get(
    '/benzinga/v1/firms',
    sValidator(
      'query',
      type({
        'benzinga_id?': 'string',
        'benzinga_id.any_of?': 'string',
        'benzinga_id.gt?': 'string',
        'benzinga_id.gte?': 'string',
        'benzinga_id.lt?': 'string',
        'benzinga_id.lte?': 'string',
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
  .get(
    '/benzinga/v1/guidance',
    sValidator(
      'query',
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'positioning?': 'string',
        'positioning.any_of?': 'string',
        'positioning.gt?': 'string',
        'positioning.gte?': 'string',
        'positioning.lt?': 'string',
        'positioning.lte?': 'string',
        'importance?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.any_of?': 'string',
        'importance.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'last_updated.any_of?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.any_of?': 'string',
        'fiscal_year.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_period?': 'string',
        'fiscal_period.any_of?': 'string',
        'fiscal_period.gt?': 'string',
        'fiscal_period.gte?': 'string',
        'fiscal_period.lt?': 'string',
        'fiscal_period.lte?': 'string',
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
  .get(
    '/benzinga/v1/ratings',
    sValidator(
      'query',
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'importance?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'rating_action?': 'string',
        'rating_action.any_of?': 'string',
        'rating_action.gt?': 'string',
        'rating_action.gte?': 'string',
        'rating_action.lt?': 'string',
        'rating_action.lte?': 'string',
        'price_target_action?': 'string',
        'price_target_action.any_of?': 'string',
        'price_target_action.gt?': 'string',
        'price_target_action.gte?': 'string',
        'price_target_action.lt?': 'string',
        'price_target_action.lte?': 'string',
        'benzinga_id?': 'string',
        'benzinga_id.any_of?': 'string',
        'benzinga_id.gt?': 'string',
        'benzinga_id.gte?': 'string',
        'benzinga_id.lt?': 'string',
        'benzinga_id.lte?': 'string',
        'benzinga_analyst_id?': 'string',
        'benzinga_analyst_id.any_of?': 'string',
        'benzinga_analyst_id.gt?': 'string',
        'benzinga_analyst_id.gte?': 'string',
        'benzinga_analyst_id.lt?': 'string',
        'benzinga_analyst_id.lte?': 'string',
        'benzinga_firm_id?': 'string',
        'benzinga_firm_id.any_of?': 'string',
        'benzinga_firm_id.gt?': 'string',
        'benzinga_firm_id.gte?': 'string',
        'benzinga_firm_id.lt?': 'string',
        'benzinga_firm_id.lte?': 'string',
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
  .get(
    '/benzinga/v2/news',
    sValidator(
      'query',
      type({
        'published?': 'string',
        'published.gt?': 'string',
        'published.gte?': 'string',
        'published.lt?': 'string',
        'published.lte?': 'string',
        'channels?': 'string',
        'channels.all_of?': 'string',
        'channels.any_of?': 'string',
        'tags?': 'string',
        'tags.all_of?': 'string',
        'tags.any_of?': 'string',
        'author?': 'string',
        'author.any_of?': 'string',
        'author.gt?': 'string',
        'author.gte?': 'string',
        'author.lt?': 'string',
        'author.lte?': 'string',
        'stocks?': 'string',
        'stocks.all_of?': 'string',
        'stocks.any_of?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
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
