import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const futuresHandler = new Hono()
  .get(
    '/futures/v1/aggs/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    sValidator(
      'query',
      z.object({
        resolution: z.string().default('1session').exactOptional(),
        window_start: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .exactOptional(),
        'window_start.gte': z.string().exactOptional(),
        'window_start.gt': z.string().exactOptional(),
        'window_start.lte': z.string().exactOptional(),
        'window_start.lt': z.string().exactOptional(),
        sort: z
          .enum(['window_start.asc', 'window_start.desc'])
          .default('window_start.desc')
          .meta({ examples: ['window_start.desc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/contracts',
    sValidator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        product_code: z.string().exactOptional(),
        'product_code.any_of': z.string().exactOptional(),
        'product_code.gt': z.string().exactOptional(),
        'product_code.gte': z.string().exactOptional(),
        'product_code.lt': z.string().exactOptional(),
        'product_code.lte': z.string().exactOptional(),
        provider_id: z.string().exactOptional(),
        provider_product_id: z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        type: z.enum(['single', 'combo']).exactOptional(),
        'type.any_of': z.enum(['single', 'combo']).exactOptional(),
        first_trade_date: z.string().exactOptional(),
        'first_trade_date.gt': z.string().exactOptional(),
        'first_trade_date.gte': z.string().exactOptional(),
        'first_trade_date.lt': z.string().exactOptional(),
        'first_trade_date.lte': z.string().exactOptional(),
        last_trade_date: z.string().exactOptional(),
        'last_trade_date.gt': z.string().exactOptional(),
        'last_trade_date.gte': z.string().exactOptional(),
        'last_trade_date.lt': z.string().exactOptional(),
        'last_trade_date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('product_code.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/exchanges',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/market-status',
    sValidator(
      'query',
      z.object({
        product_code: z.string().exactOptional(),
        'product_code.any_of': z.string().exactOptional(),
        'product_code.gt': z.string().exactOptional(),
        'product_code.gte': z.string().exactOptional(),
        'product_code.lt': z.string().exactOptional(),
        'product_code.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/products',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        'name.any_of': z.string().exactOptional(),
        'name.gt': z.string().exactOptional(),
        'name.gte': z.string().exactOptional(),
        'name.lt': z.string().exactOptional(),
        'name.lte': z.string().exactOptional(),
        product_code: z.string().exactOptional(),
        'product_code.any_of': z.string().exactOptional(),
        'product_code.gt': z.string().exactOptional(),
        'product_code.gte': z.string().exactOptional(),
        'product_code.lt': z.string().exactOptional(),
        'product_code.lte': z.string().exactOptional(),
        provider_id: z.string().exactOptional(),
        date: z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        trading_venue: z.string().exactOptional(),
        'trading_venue.any_of': z.string().exactOptional(),
        'trading_venue.gt': z.string().exactOptional(),
        'trading_venue.gte': z.string().exactOptional(),
        'trading_venue.lt': z.string().exactOptional(),
        'trading_venue.lte': z.string().exactOptional(),
        sector: z
          .enum([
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
          ])
          .exactOptional(),
        'sector.any_of': z
          .enum([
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
          ])
          .exactOptional(),
        sub_sector: z
          .enum([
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
          ])
          .exactOptional(),
        'sub_sector.any_of': z
          .enum([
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
          ])
          .exactOptional(),
        asset_class: z.enum(['alt_investment', 'commodity', 'financials']).exactOptional(),
        'asset_class.any_of': z.enum(['alt_investment', 'commodity', 'financials']).exactOptional(),
        asset_sub_class: z
          .enum([
            'agricultural',
            'commodity_index',
            'energy',
            'equity',
            'foreign_exchange',
            'freight',
            'housing',
            'interest_rate',
            'metals',
            'weather',
          ])
          .exactOptional(),
        'asset_sub_class.any_of': z
          .enum([
            'agricultural',
            'commodity_index',
            'energy',
            'equity',
            'foreign_exchange',
            'freight',
            'housing',
            'interest_rate',
            'metals',
            'weather',
          ])
          .exactOptional(),
        type: z.enum(['single', 'combo']).exactOptional(),
        'type.any_of': z.enum(['single', 'combo']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/quotes/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        session_end_date: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('timestamp.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/schedules',
    sValidator(
      'query',
      z.object({
        product_code: z.string().exactOptional(),
        'product_code.any_of': z.string().exactOptional(),
        'product_code.gt': z.string().exactOptional(),
        'product_code.gte': z.string().exactOptional(),
        'product_code.lt': z.string().exactOptional(),
        'product_code.lte': z.string().exactOptional(),
        session_end_date: z.string().exactOptional(),
        'session_end_date.gt': z.string().exactOptional(),
        'session_end_date.gte': z.string().exactOptional(),
        'session_end_date.lt': z.string().exactOptional(),
        'session_end_date.lte': z.string().exactOptional(),
        trading_venue: z.string().exactOptional(),
        'trading_venue.any_of': z.string().exactOptional(),
        'trading_venue.gt': z.string().exactOptional(),
        'trading_venue.gte': z.string().exactOptional(),
        'trading_venue.lt': z.string().exactOptional(),
        'trading_venue.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('product_code.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/snapshot',
    sValidator(
      'query',
      z.object({
        product_code: z.string().exactOptional(),
        'product_code.any_of': z.string().exactOptional(),
        'product_code.gt': z.string().exactOptional(),
        'product_code.gte': z.string().exactOptional(),
        'product_code.lt': z.string().exactOptional(),
        'product_code.lte': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/trades/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        session_end_date: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(10)
          .exactOptional(),
        sort: z.string().default('timestamp.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
