import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const futuresHandler = new Hono()
  .get(
    '/futures/v1/aggs/:ticker',
    sValidator('param', type({ ticker: 'string' })),
    sValidator(
      'query',
      type({
        'resolution?': 'string',
        'window_start?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000'),
        'window_start.gte?': 'string',
        'window_start.gt?': 'string',
        'window_start.lte?': 'string',
        'window_start.lt?': 'string',
        'sort?': "'window_start.asc' | 'window_start.desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/contracts',
    sValidator(
      'query',
      type({
        'date?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'product_code?': 'string',
        'product_code.any_of?': 'string',
        'product_code.gt?': 'string',
        'product_code.gte?': 'string',
        'product_code.lt?': 'string',
        'product_code.lte?': 'string',
        'provider_id?': 'string',
        'provider_product_id?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': "'single' | 'combo'",
        'type.any_of?': "'single' | 'combo'",
        'first_trade_date?': 'string',
        'first_trade_date.gt?': 'string',
        'first_trade_date.gte?': 'string',
        'first_trade_date.lt?': 'string',
        'first_trade_date.lte?': 'string',
        'last_trade_date?': 'string',
        'last_trade_date.gt?': 'string',
        'last_trade_date.gte?': 'string',
        'last_trade_date.lt?': 'string',
        'last_trade_date.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/exchanges',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/market-status',
    sValidator(
      'query',
      type({
        'product_code?': 'string',
        'product_code.any_of?': 'string',
        'product_code.gt?': 'string',
        'product_code.gte?': 'string',
        'product_code.lt?': 'string',
        'product_code.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/products',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'name.any_of?': 'string',
        'name.gt?': 'string',
        'name.gte?': 'string',
        'name.lt?': 'string',
        'name.lte?': 'string',
        'product_code?': 'string',
        'product_code.any_of?': 'string',
        'product_code.gt?': 'string',
        'product_code.gte?': 'string',
        'product_code.lt?': 'string',
        'product_code.lte?': 'string',
        'provider_id?': 'string',
        'date?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'trading_venue?': 'string',
        'trading_venue.any_of?': 'string',
        'trading_venue.gt?': 'string',
        'trading_venue.gte?': 'string',
        'trading_venue.lt?': 'string',
        'trading_venue.lte?': 'string',
        'sector?': type.enumerated(
          'asia',
          'base',
          'biofuels',
          'coal',
          'cross_rates',
          'crude_oil',
          'custom_index',
          'dairy',
          'dj_ubs_ci',
          'electricity',
          'emissions',
          'europe',
          'fertilizer',
          'forestry',
          'grains_and_oilseeds',
          'intl_index',
          'liq_nat_gas_lng',
          'livestock',
          'long_term_gov',
          'long_term_non_gov',
          'majors',
          'minors',
          'nat_gas',
          'nat_gas_liq_petro',
          'precious',
          'refined_products',
          's_and_p_gsci',
          'sel_sector_index',
          'short_term_gov',
          'short_term_non_gov',
          'softs',
          'us',
          'us_index',
          'wet_bulk',
        ),
        'sector.any_of?': type.enumerated(
          'asia',
          'base',
          'biofuels',
          'coal',
          'cross_rates',
          'crude_oil',
          'custom_index',
          'dairy',
          'dj_ubs_ci',
          'electricity',
          'emissions',
          'europe',
          'fertilizer',
          'forestry',
          'grains_and_oilseeds',
          'intl_index',
          'liq_nat_gas_lng',
          'livestock',
          'long_term_gov',
          'long_term_non_gov',
          'majors',
          'minors',
          'nat_gas',
          'nat_gas_liq_petro',
          'precious',
          'refined_products',
          's_and_p_gsci',
          'sel_sector_index',
          'short_term_gov',
          'short_term_non_gov',
          'softs',
          'us',
          'us_index',
          'wet_bulk',
        ),
        'sub_sector?': type.enumerated(
          'asian',
          'canadian',
          'cat',
          'cooling_degree_days',
          'ercot',
          'european',
          'gulf',
          'heating_degree_days',
          'iso_ne',
          'large_cap_index',
          'mid_cap_index',
          'miso',
          'north_american',
          'nyiso',
          'pjm',
          'small_cap_index',
          'west',
          'western_power',
        ),
        'sub_sector.any_of?': type.enumerated(
          'asian',
          'canadian',
          'cat',
          'cooling_degree_days',
          'ercot',
          'european',
          'gulf',
          'heating_degree_days',
          'iso_ne',
          'large_cap_index',
          'mid_cap_index',
          'miso',
          'north_american',
          'nyiso',
          'pjm',
          'small_cap_index',
          'west',
          'western_power',
        ),
        'asset_class?': "'alt_investment' | 'commodity' | 'financials'",
        'asset_class.any_of?': "'alt_investment' | 'commodity' | 'financials'",
        'asset_sub_class?':
          "'agricultural' | 'commodity_index' | 'energy' | 'equity' | 'foreign_exchange' | 'freight' | 'housing' | 'interest_rate' | 'metals' | 'weather'",
        'asset_sub_class.any_of?':
          "'agricultural' | 'commodity_index' | 'energy' | 'equity' | 'foreign_exchange' | 'freight' | 'housing' | 'interest_rate' | 'metals' | 'weather'",
        'type?': "'single' | 'combo'",
        'type.any_of?': "'single' | 'combo'",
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
    '/futures/v1/quotes/:ticker',
    sValidator('param', type({ ticker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.gte?': 'string',
        'timestamp.lt?': 'string',
        'timestamp.lte?': 'string',
        'session_end_date?': 'string',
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
    '/futures/v1/schedules',
    sValidator(
      'query',
      type({
        'product_code?': 'string',
        'product_code.any_of?': 'string',
        'product_code.gt?': 'string',
        'product_code.gte?': 'string',
        'product_code.lt?': 'string',
        'product_code.lte?': 'string',
        'session_end_date?': 'string',
        'session_end_date.gt?': 'string',
        'session_end_date.gte?': 'string',
        'session_end_date.lt?': 'string',
        'session_end_date.lte?': 'string',
        'trading_venue?': 'string',
        'trading_venue.any_of?': 'string',
        'trading_venue.gt?': 'string',
        'trading_venue.gte?': 'string',
        'trading_venue.lt?': 'string',
        'trading_venue.lte?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/snapshot',
    sValidator(
      'query',
      type({
        'product_code?': 'string',
        'product_code.any_of?': 'string',
        'product_code.gt?': 'string',
        'product_code.gte?': 'string',
        'product_code.lt?': 'string',
        'product_code.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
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
    '/futures/v1/trades/:ticker',
    sValidator('param', type({ ticker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.gte?': 'string',
        'timestamp.lt?': 'string',
        'timestamp.lte?': 'string',
        'session_end_date?': 'string',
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
