import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const futuresHandler = new Hono()
  .get(
    '/futures/v1/aggs/:ticker',
    tbValidator('param', Type.Object({ ticker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        resolution: Type.Optional(Type.String({ default: '1session' })),
        window_start: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'window_start.gte': Type.Optional(Type.String()),
        'window_start.gt': Type.Optional(Type.String()),
        'window_start.lte': Type.Optional(Type.String()),
        'window_start.lt': Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('window_start.asc'), Type.Literal('window_start.desc')], {
            examples: ['window_start.desc'],
            default: 'window_start.desc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/contracts',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
        product_code: Type.Optional(Type.String()),
        'product_code.any_of': Type.Optional(Type.String()),
        'product_code.gt': Type.Optional(Type.String()),
        'product_code.gte': Type.Optional(Type.String()),
        'product_code.lt': Type.Optional(Type.String()),
        'product_code.lte': Type.Optional(Type.String()),
        provider_id: Type.Optional(Type.String()),
        provider_product_id: Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        type: Type.Optional(Type.Union([Type.Literal('single'), Type.Literal('combo')])),
        'type.any_of': Type.Optional(Type.Union([Type.Literal('single'), Type.Literal('combo')])),
        first_trade_date: Type.Optional(Type.String()),
        'first_trade_date.gt': Type.Optional(Type.String()),
        'first_trade_date.gte': Type.Optional(Type.String()),
        'first_trade_date.lt': Type.Optional(Type.String()),
        'first_trade_date.lte': Type.Optional(Type.String()),
        last_trade_date: Type.Optional(Type.String()),
        'last_trade_date.gt': Type.Optional(Type.String()),
        'last_trade_date.gte': Type.Optional(Type.String()),
        'last_trade_date.lt': Type.Optional(Type.String()),
        'last_trade_date.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'product_code.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/exchanges',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/market-status',
    tbValidator(
      'query',
      Type.Object({
        product_code: Type.Optional(Type.String()),
        'product_code.any_of': Type.Optional(Type.String()),
        'product_code.gt': Type.Optional(Type.String()),
        'product_code.gte': Type.Optional(Type.String()),
        'product_code.lt': Type.Optional(Type.String()),
        'product_code.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/products',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        'name.any_of': Type.Optional(Type.String()),
        'name.gt': Type.Optional(Type.String()),
        'name.gte': Type.Optional(Type.String()),
        'name.lt': Type.Optional(Type.String()),
        'name.lte': Type.Optional(Type.String()),
        product_code: Type.Optional(Type.String()),
        'product_code.any_of': Type.Optional(Type.String()),
        'product_code.gt': Type.Optional(Type.String()),
        'product_code.gte': Type.Optional(Type.String()),
        'product_code.lt': Type.Optional(Type.String()),
        'product_code.lte': Type.Optional(Type.String()),
        provider_id: Type.Optional(Type.String()),
        date: Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
        trading_venue: Type.Optional(Type.String()),
        'trading_venue.any_of': Type.Optional(Type.String()),
        'trading_venue.gt': Type.Optional(Type.String()),
        'trading_venue.gte': Type.Optional(Type.String()),
        'trading_venue.lt': Type.Optional(Type.String()),
        'trading_venue.lte': Type.Optional(Type.String()),
        sector: Type.Optional(
          Type.Union([
            Type.Literal('asia'),
            Type.Literal('base'),
            Type.Literal('biofuels'),
            Type.Literal('coal'),
            Type.Literal('cross_rates'),
            Type.Literal('crude_oil'),
            Type.Literal('custom_index'),
            Type.Literal('dairy'),
            Type.Literal('dj_ubs_ci'),
            Type.Literal('electricity'),
            Type.Literal('emissions'),
            Type.Literal('europe'),
            Type.Literal('fertilizer'),
            Type.Literal('forestry'),
            Type.Literal('grains_and_oilseeds'),
            Type.Literal('intl_index'),
            Type.Literal('liq_nat_gas_lng'),
            Type.Literal('livestock'),
            Type.Literal('long_term_gov'),
            Type.Literal('long_term_non_gov'),
            Type.Literal('majors'),
            Type.Literal('minors'),
            Type.Literal('nat_gas'),
            Type.Literal('nat_gas_liq_petro'),
            Type.Literal('precious'),
            Type.Literal('refined_products'),
            Type.Literal('s_and_p_gsci'),
            Type.Literal('sel_sector_index'),
            Type.Literal('short_term_gov'),
            Type.Literal('short_term_non_gov'),
            Type.Literal('softs'),
            Type.Literal('us'),
            Type.Literal('us_index'),
            Type.Literal('wet_bulk'),
          ]),
        ),
        'sector.any_of': Type.Optional(
          Type.Union([
            Type.Literal('asia'),
            Type.Literal('base'),
            Type.Literal('biofuels'),
            Type.Literal('coal'),
            Type.Literal('cross_rates'),
            Type.Literal('crude_oil'),
            Type.Literal('custom_index'),
            Type.Literal('dairy'),
            Type.Literal('dj_ubs_ci'),
            Type.Literal('electricity'),
            Type.Literal('emissions'),
            Type.Literal('europe'),
            Type.Literal('fertilizer'),
            Type.Literal('forestry'),
            Type.Literal('grains_and_oilseeds'),
            Type.Literal('intl_index'),
            Type.Literal('liq_nat_gas_lng'),
            Type.Literal('livestock'),
            Type.Literal('long_term_gov'),
            Type.Literal('long_term_non_gov'),
            Type.Literal('majors'),
            Type.Literal('minors'),
            Type.Literal('nat_gas'),
            Type.Literal('nat_gas_liq_petro'),
            Type.Literal('precious'),
            Type.Literal('refined_products'),
            Type.Literal('s_and_p_gsci'),
            Type.Literal('sel_sector_index'),
            Type.Literal('short_term_gov'),
            Type.Literal('short_term_non_gov'),
            Type.Literal('softs'),
            Type.Literal('us'),
            Type.Literal('us_index'),
            Type.Literal('wet_bulk'),
          ]),
        ),
        sub_sector: Type.Optional(
          Type.Union([
            Type.Literal('asian'),
            Type.Literal('canadian'),
            Type.Literal('cat'),
            Type.Literal('cooling_degree_days'),
            Type.Literal('ercot'),
            Type.Literal('european'),
            Type.Literal('gulf'),
            Type.Literal('heating_degree_days'),
            Type.Literal('iso_ne'),
            Type.Literal('large_cap_index'),
            Type.Literal('mid_cap_index'),
            Type.Literal('miso'),
            Type.Literal('north_american'),
            Type.Literal('nyiso'),
            Type.Literal('pjm'),
            Type.Literal('small_cap_index'),
            Type.Literal('west'),
            Type.Literal('western_power'),
          ]),
        ),
        'sub_sector.any_of': Type.Optional(
          Type.Union([
            Type.Literal('asian'),
            Type.Literal('canadian'),
            Type.Literal('cat'),
            Type.Literal('cooling_degree_days'),
            Type.Literal('ercot'),
            Type.Literal('european'),
            Type.Literal('gulf'),
            Type.Literal('heating_degree_days'),
            Type.Literal('iso_ne'),
            Type.Literal('large_cap_index'),
            Type.Literal('mid_cap_index'),
            Type.Literal('miso'),
            Type.Literal('north_american'),
            Type.Literal('nyiso'),
            Type.Literal('pjm'),
            Type.Literal('small_cap_index'),
            Type.Literal('west'),
            Type.Literal('western_power'),
          ]),
        ),
        asset_class: Type.Optional(
          Type.Union([
            Type.Literal('alt_investment'),
            Type.Literal('commodity'),
            Type.Literal('financials'),
          ]),
        ),
        'asset_class.any_of': Type.Optional(
          Type.Union([
            Type.Literal('alt_investment'),
            Type.Literal('commodity'),
            Type.Literal('financials'),
          ]),
        ),
        asset_sub_class: Type.Optional(
          Type.Union([
            Type.Literal('agricultural'),
            Type.Literal('commodity_index'),
            Type.Literal('energy'),
            Type.Literal('equity'),
            Type.Literal('foreign_exchange'),
            Type.Literal('freight'),
            Type.Literal('housing'),
            Type.Literal('interest_rate'),
            Type.Literal('metals'),
            Type.Literal('weather'),
          ]),
        ),
        'asset_sub_class.any_of': Type.Optional(
          Type.Union([
            Type.Literal('agricultural'),
            Type.Literal('commodity_index'),
            Type.Literal('energy'),
            Type.Literal('equity'),
            Type.Literal('foreign_exchange'),
            Type.Literal('freight'),
            Type.Literal('housing'),
            Type.Literal('interest_rate'),
            Type.Literal('metals'),
            Type.Literal('weather'),
          ]),
        ),
        type: Type.Optional(Type.Union([Type.Literal('single'), Type.Literal('combo')])),
        'type.any_of': Type.Optional(Type.Union([Type.Literal('single'), Type.Literal('combo')])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'date.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/quotes/:ticker',
    tbValidator('param', Type.Object({ ticker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        session_end_date: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'timestamp.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/schedules',
    tbValidator(
      'query',
      Type.Object({
        product_code: Type.Optional(Type.String()),
        'product_code.any_of': Type.Optional(Type.String()),
        'product_code.gt': Type.Optional(Type.String()),
        'product_code.gte': Type.Optional(Type.String()),
        'product_code.lt': Type.Optional(Type.String()),
        'product_code.lte': Type.Optional(Type.String()),
        session_end_date: Type.Optional(Type.String()),
        'session_end_date.gt': Type.Optional(Type.String()),
        'session_end_date.gte': Type.Optional(Type.String()),
        'session_end_date.lt': Type.Optional(Type.String()),
        'session_end_date.lte': Type.Optional(Type.String()),
        trading_venue: Type.Optional(Type.String()),
        'trading_venue.any_of': Type.Optional(Type.String()),
        'trading_venue.gt': Type.Optional(Type.String()),
        'trading_venue.gte': Type.Optional(Type.String()),
        'trading_venue.lt': Type.Optional(Type.String()),
        'trading_venue.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'product_code.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/snapshot',
    tbValidator(
      'query',
      Type.Object({
        product_code: Type.Optional(Type.String()),
        'product_code.any_of': Type.Optional(Type.String()),
        'product_code.gt': Type.Optional(Type.String()),
        'product_code.gte': Type.Optional(Type.String()),
        'product_code.lt': Type.Optional(Type.String()),
        'product_code.lte': Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'ticker.asc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/futures/v1/trades/:ticker',
    tbValidator('param', Type.Object({ ticker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        session_end_date: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'timestamp.desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
