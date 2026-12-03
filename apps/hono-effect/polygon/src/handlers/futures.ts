import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const futuresHandler = new Hono()
  .get(
    '/futures/v1/aggs/:ticker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resolution: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1session')),
          ),
          window_start: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          'window_start.gte': Schema.optionalKey(Schema.String),
          'window_start.gt': Schema.optionalKey(Schema.String),
          'window_start.lte': Schema.optionalKey(Schema.String),
          'window_start.lt': Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['window_start.asc', 'window_start.desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('window_start.desc')))
            .annotate({ jsonSchemaExamples: ['window_start.desc'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/contracts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          provider_id: Schema.optionalKey(Schema.String),
          provider_product_id: Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['single', 'combo'])),
          'type.any_of': Schema.optionalKey(Schema.Literals(['single', 'combo'])),
          first_trade_date: Schema.optionalKey(Schema.String),
          'first_trade_date.gt': Schema.optionalKey(Schema.String),
          'first_trade_date.gte': Schema.optionalKey(Schema.String),
          'first_trade_date.lt': Schema.optionalKey(Schema.String),
          'first_trade_date.lte': Schema.optionalKey(Schema.String),
          last_trade_date: Schema.optionalKey(Schema.String),
          'last_trade_date.gt': Schema.optionalKey(Schema.String),
          'last_trade_date.gte': Schema.optionalKey(Schema.String),
          'last_trade_date.lt': Schema.optionalKey(Schema.String),
          'last_trade_date.lte': Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('product_code.asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/exchanges',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/market-status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/products',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          'name.any_of': Schema.optionalKey(Schema.String),
          'name.gt': Schema.optionalKey(Schema.String),
          'name.gte': Schema.optionalKey(Schema.String),
          'name.lt': Schema.optionalKey(Schema.String),
          'name.lte': Schema.optionalKey(Schema.String),
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          provider_id: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          trading_venue: Schema.optionalKey(Schema.String),
          'trading_venue.any_of': Schema.optionalKey(Schema.String),
          'trading_venue.gt': Schema.optionalKey(Schema.String),
          'trading_venue.gte': Schema.optionalKey(Schema.String),
          'trading_venue.lt': Schema.optionalKey(Schema.String),
          'trading_venue.lte': Schema.optionalKey(Schema.String),
          sector: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          'sector.any_of': Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          sub_sector: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          'sub_sector.any_of': Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          asset_class: Schema.optionalKey(
            Schema.Literals(['alt_investment', 'commodity', 'financials']),
          ),
          'asset_class.any_of': Schema.optionalKey(
            Schema.Literals(['alt_investment', 'commodity', 'financials']),
          ),
          asset_sub_class: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          'asset_sub_class.any_of': Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          type: Schema.optionalKey(Schema.Literals(['single', 'combo'])),
          'type.any_of': Schema.optionalKey(Schema.Literals(['single', 'combo'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/quotes/:ticker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          session_end_date: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('timestamp.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/schedules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          session_end_date: Schema.optionalKey(Schema.String),
          'session_end_date.gt': Schema.optionalKey(Schema.String),
          'session_end_date.gte': Schema.optionalKey(Schema.String),
          'session_end_date.lt': Schema.optionalKey(Schema.String),
          'session_end_date.lte': Schema.optionalKey(Schema.String),
          trading_venue: Schema.optionalKey(Schema.String),
          'trading_venue.any_of': Schema.optionalKey(Schema.String),
          'trading_venue.gt': Schema.optionalKey(Schema.String),
          'trading_venue.gte': Schema.optionalKey(Schema.String),
          'trading_venue.lt': Schema.optionalKey(Schema.String),
          'trading_venue.lte': Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('product_code.asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/snapshot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_code: Schema.optionalKey(Schema.String),
          'product_code.any_of': Schema.optionalKey(Schema.String),
          'product_code.gt': Schema.optionalKey(Schema.String),
          'product_code.gte': Schema.optionalKey(Schema.String),
          'product_code.lt': Schema.optionalKey(Schema.String),
          'product_code.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ticker.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/trades/:ticker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          session_end_date: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('timestamp.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
