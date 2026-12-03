import { t, type UnwrapSchema } from 'elysia'

export const FuturesModel = {
  AggregatesV1Params: t.Object({ ticker: t.String() }),
  AggregatesV1Query: t.Object({
    resolution: t.Optional(t.String({ default: '1session' })),
    window_start: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 1000 })),
    'window_start.gte': t.Optional(t.String()),
    'window_start.gt': t.Optional(t.String()),
    'window_start.lte': t.Optional(t.String()),
    'window_start.lt': t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['window_start.asc', 'window_start.desc'], {
        example: 'window_start.desc',
        default: 'window_start.desc',
      }),
    ),
  }),
  AggregatesV1Response200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, the URL to the next page of results.' }),
    ),
    results: t.Array(
      t.Object({
        close: t.Number({ format: 'double', description: 'The last price within the timeframe.' }),
        dollar_volume: t.Number({
          format: 'double',
          description:
            'The sum of price × size across all trades in the window, expressed in the contract\'s quoted price units, which are the same units as the bar\'s open, high, low, and close. Despite the field name, no contract multiplier is applied, so this is not a notional dollar value. See the <a href="/docs/rest/futures/products">Products endpoint</a> for contract multiplier details. Because dollar_volume is a raw sum, you can use it to compute a volume-weighted average price (VWAP) over any span of bars: sum dollar_volume across the bars in the window and divide by the summed volume.',
        }),
        high: t.Number({
          format: 'double',
          description: 'The highest price within the timeframe.',
        }),
        low: t.Number({ format: 'double', description: 'The lowest price within the timeframe.' }),
        open: t.Number({
          format: 'double',
          description: 'The opening price within the timeframe.',
        }),
        session_end_date: t.String({
          description:
            "Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format. Sessions are named by this end date, while window_start holds the session's start date, which for session candles is the day before.",
        }),
        settlement_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The price the contract settled at for this session. Included for session, week, month, quarter, and year candles; for multi-session candles it is the settlement of the final session in the period. Not returned for intraday candles (sec, min, hour).',
          }),
        ),
        ticker: t.String({ description: 'The ticker for the contract.' }),
        transactions: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of transactions that occurred within the timeframe.',
        }),
        volume: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of contracts that traded within the timeframe.',
        }),
        window_start: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The timestamp of the beginning of the candlestick’s aggregation window.',
        }),
      }),
    ),
    status: t.String({ description: 'The status of the response.' }),
  }),
  get_futures_v1_contractsQuery: t.Object({
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    product_code: t.Optional(t.String()),
    'product_code.any_of': t.Optional(t.String()),
    'product_code.gt': t.Optional(t.String()),
    'product_code.gte': t.Optional(t.String()),
    'product_code.lt': t.Optional(t.String()),
    'product_code.lte': t.Optional(t.String()),
    provider_id: t.Optional(t.String()),
    provider_product_id: t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    type: t.Optional(t.UnionEnum(['single', 'combo'], { default: undefined })),
    'type.any_of': t.Optional(t.UnionEnum(['single', 'combo'], { default: undefined })),
    first_trade_date: t.Optional(t.String()),
    'first_trade_date.gt': t.Optional(t.String()),
    'first_trade_date.gte': t.Optional(t.String()),
    'first_trade_date.lt': t.Optional(t.String()),
    'first_trade_date.lte': t.Optional(t.String()),
    last_trade_date: t.Optional(t.String()),
    'last_trade_date.gt': t.Optional(t.String()),
    'last_trade_date.gte': t.Optional(t.String()),
    'last_trade_date.lt': t.Optional(t.String()),
    'last_trade_date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    sort: t.Optional(t.String({ default: 'product_code.asc' })),
  }),
  get_futures_v1_contractsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        active: t.Boolean({
          description:
            'Whether or not a given contract was tradeable at the given point in time. Active is true when (first_trade_date <= date <= last_trade_date) and false otherwise.',
        }),
        date: t.Date({
          description:
            'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about contracts for the specified day.',
        }),
        days_to_maturity: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              "The number of calendar days between the 'date' and the contract's final settlement date.",
          }),
        ),
        first_trade_date: t.Optional(
          t.Date({ description: 'The first day on which the contract was tradeable.' }),
        ),
        group_code: t.Optional(
          t.String({
            description:
              'An identifier used to identify logical groups of products. The group_code is only populated for contracts listed for trading on CME Globex.',
          }),
        ),
        last_trade_date: t.Optional(
          t.Date({ description: 'The last day on which the contract was tradeable.' }),
        ),
        max_order_quantity: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The maximum order quantity.',
          }),
        ),
        min_order_quantity: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The minimum order quantity.',
          }),
        ),
        name: t.Optional(t.String({ description: 'The name of this contract.' })),
        product_code: t.Optional(
          t.String({ description: "The identifier for the contract's product." }),
        ),
        provider_id: t.Optional(
          t.String({
            description:
              'A unique identifier for the contract assigned by the data provider. Note that this value is null for historical data (pre-2025-03-12).',
          }),
        ),
        provider_product_id: t.Optional(
          t.String({
            description:
              'A unique identifier for the product to which a contract, or contracts, belongs. Note that this value is null for historical data (pre-2025-03-12).',
          }),
        ),
        settlement_date: t.Optional(
          t.Date({ description: 'The date on which this contract settles.' }),
        ),
        settlement_tick_size: t.Optional(
          t.Number({ format: 'double', description: 'The tick size for settlement.' }),
        ),
        spread_tick_size: t.Optional(
          t.Number({ format: 'double', description: 'The tick size for spreads.' }),
        ),
        ticker: t.Optional(t.String({ description: 'The ticker for the contract.' })),
        trade_tick_size: t.Optional(
          t.Number({ format: 'double', description: 'The tick size for trades.' }),
        ),
        trading_venue: t.Optional(
          t.String({
            description: 'The trading venue (MIC) for the exchange on which this contract trades.',
          }),
        ),
        type: t.Optional(
          t.String({
            description:
              "The type of contract, one of 'single' or 'combo'. Leaving this filter blank will query for contracts where type is 'single', 'combo' or empty. This field only exists on contracts as of 2025-03-12 and later. It will be null when date < 2025-03-12.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_futures_v1_contractsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_futures_v1_exchangesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  get_futures_v1_exchangesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        acronym: t.Optional(
          t.String({
            description:
              "Well-known acronym for the exchange (e.g., 'CME', 'NYMEX', 'CBOT', 'COMEX').",
          }),
        ),
        id: t.String({
          description: 'Numeric identifier for the futures exchange or trading venue.',
        }),
        locale: t.String({ description: 'Geographic location code where the exchange operates.' }),
        mic: t.Optional(
          t.String({
            description:
              'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the futures market.',
          }),
        ),
        name: t.String({
          description:
            "Full official name of the futures exchange (e.g., 'Chicago Mercantile Exchange', 'New York Mercantile Exchange').",
        }),
        operating_mic: t.Optional(
          t.String({ description: 'Operating Market Identifier Code for the futures exchange.' }),
        ),
        type: t.String({
          description:
            "Type of venue - 'exchange' for futures exchanges and derivatives trading platforms.",
        }),
        url: t.Optional(
          t.String({ description: 'Official website URL of the futures exchange organization.' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_futures_v1_exchangesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getFuturesV1MarketStatusQuery: t.Object({
    product_code: t.Optional(t.String()),
    'product_code.any_of': t.Optional(t.String()),
    'product_code.gt': t.Optional(t.String()),
    'product_code.gte': t.Optional(t.String()),
    'product_code.lt': t.Optional(t.String()),
    'product_code.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
  }),
  getFuturesV1MarketStatusResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        market_event: t.Optional(
          t.String({ description: 'The current status of the market for the product.' }),
        ),
        name: t.Optional(t.String({ description: 'The name of the futures product.' })),
        product_code: t.Optional(
          t.String({
            description: 'The product code of the futures contracts for which you want statuses.',
          }),
        ),
        session_end_date: t.Optional(
          t.Date({ description: 'The trading date for the current session.' }),
        ),
        timestamp: t.Optional(
          t.String({ description: 'The timestamp for the given market event.' }),
        ),
        trading_venue: t.Optional(
          t.String({
            description:
              'The trading venue (MIC) for the exchange on which the corresponding product trades.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getFuturesV1MarketStatusResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_futures_v1_productsQuery: t.Object({
    name: t.Optional(t.String()),
    'name.any_of': t.Optional(t.String()),
    'name.gt': t.Optional(t.String()),
    'name.gte': t.Optional(t.String()),
    'name.lt': t.Optional(t.String()),
    'name.lte': t.Optional(t.String()),
    product_code: t.Optional(t.String()),
    'product_code.any_of': t.Optional(t.String()),
    'product_code.gt': t.Optional(t.String()),
    'product_code.gte': t.Optional(t.String()),
    'product_code.lt': t.Optional(t.String()),
    'product_code.lte': t.Optional(t.String()),
    provider_id: t.Optional(t.String()),
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    trading_venue: t.Optional(t.String()),
    'trading_venue.any_of': t.Optional(t.String()),
    'trading_venue.gt': t.Optional(t.String()),
    'trading_venue.gte': t.Optional(t.String()),
    'trading_venue.lt': t.Optional(t.String()),
    'trading_venue.lte': t.Optional(t.String()),
    sector: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    'sector.any_of': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    sub_sector: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    'sub_sector.any_of': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    asset_class: t.Optional(
      t.UnionEnum(['alt_investment', 'commodity', 'financials'], { default: undefined }),
    ),
    'asset_class.any_of': t.Optional(
      t.UnionEnum(['alt_investment', 'commodity', 'financials'], { default: undefined }),
    ),
    asset_sub_class: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    'asset_sub_class.any_of': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    type: t.Optional(t.UnionEnum(['single', 'combo'], { default: undefined })),
    'type.any_of': t.Optional(t.UnionEnum(['single', 'combo'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.asc' })),
  }),
  get_futures_v1_productsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        asset_class: t.Optional(
          t.String({ description: 'The asset class to which the product belongs.' }),
        ),
        asset_sub_class: t.Optional(
          t.String({ description: 'The asset sub-class to which the product belongs.' }),
        ),
        clearing_symbol: t.Optional(
          t.String({
            description:
              "The clearing symbol assigned to this product by the exchange's clearing house.",
          }),
        ),
        clearing_venue: t.Optional(
          t.String({
            description:
              "The exchange identifier for the clearing house that clears this product's contracts.",
          }),
        ),
        date: t.Optional(
          t.Date({
            description:
              'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about products for the specified day.',
          }),
        ),
        last_updated: t.Optional(
          t.Date({ description: 'The date and time at which this product was last updated.' }),
        ),
        name: t.Optional(t.String({ description: 'The full name of the product.' })),
        price_quotation: t.Optional(
          t.String({ description: 'The quoted price for this product.' }),
        ),
        product_code: t.Optional(t.String({ description: 'The identifier for the product.' })),
        provider_id: t.Optional(
          t.String({
            description:
              'A unique identifier for the product assigned by the data provider. Can be used to distinguish products that share a product code.',
          }),
        ),
        sector: t.Optional(t.String({ description: 'The sector to which the product belongs.' })),
        settlement_currency_code: t.Optional(
          t.String({ description: 'The currency in which this product settles.' }),
        ),
        settlement_method: t.Optional(
          t.String({
            description:
              'The method of settlement for this product (Financially Settled or Deliverable).',
          }),
        ),
        settlement_type: t.Optional(
          t.String({ description: 'The type of settlement for this product.' }),
        ),
        strategy_type: t.Optional(
          t.String({
            description:
              'The strategy type for combo products (e.g. calendar, butterfly, strip). Null for single products.',
          }),
        ),
        sub_sector: t.Optional(
          t.String({ description: 'The sub-sector to which the product belongs.' }),
        ),
        trade_currency_code: t.Optional(
          t.String({ description: "The currency in which this product's contracts trade." }),
        ),
        trading_venue: t.Optional(
          t.String({
            description:
              "The trading venue (MIC) for the exchange on which this product's contracts trade.",
          }),
        ),
        type: t.Optional(
          t.String({
            description:
              "The type of product, one of 'single' or 'combo'. Leaving this filter blank will query for both 'single' and 'combo' types.",
          }),
        ),
        unit_of_measure: t.Optional(
          t.String({ description: 'The unit of measure for this product.' }),
        ),
        unit_of_measure_qty: t.Optional(
          t.Number({
            format: 'float',
            description: 'The quantity of the unit of measure for this product.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_futures_v1_productsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_futures_v1_quotes_tickerParams: t.Object({ ticker: t.String() }),
  get_futures_v1_quotes_tickerQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    session_end_date: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'timestamp.desc' })),
  }),
  get_futures_v1_quotes_tickerResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        ask_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The ask price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
          }),
        ),
        ask_size: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              'The quote size represents the number of futures contracts available at the given ask price.',
          }),
        ),
        ask_timestamp: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The time when the ask price was submitted to the exchange.',
          }),
        ),
        bid_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The bid price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
          }),
        ),
        bid_size: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              'The quote size represents the number of futures contracts available at the given bid price.',
          }),
        ),
        bid_timestamp: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The time when the bid price was submitted to the exchange.',
          }),
        ),
        channel: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The CME multicast channel this event was sourced from.',
        }),
        report_sequence: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The reporting sequence number.',
        }),
        sequence_number: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The unique sequence number assigned to this quote by the exchange.',
        }),
        session_end_date: t.Optional(
          t.Date({
            description:
              'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
          }),
        ),
        ticker: t.String({
          description:
            'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
        }),
        timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The time when the quote was generated at the exchange to nanosecond precision.',
        }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_futures_v1_quotes_tickerResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_futures_v1_schedulesQuery: t.Object({
    product_code: t.Optional(t.String()),
    'product_code.any_of': t.Optional(t.String()),
    'product_code.gt': t.Optional(t.String()),
    'product_code.gte': t.Optional(t.String()),
    'product_code.lt': t.Optional(t.String()),
    'product_code.lte': t.Optional(t.String()),
    session_end_date: t.Optional(t.String()),
    'session_end_date.gt': t.Optional(t.String()),
    'session_end_date.gte': t.Optional(t.String()),
    'session_end_date.lt': t.Optional(t.String()),
    'session_end_date.lte': t.Optional(t.String()),
    trading_venue: t.Optional(t.String()),
    'trading_venue.any_of': t.Optional(t.String()),
    'trading_venue.gt': t.Optional(t.String()),
    'trading_venue.gte': t.Optional(t.String()),
    'trading_venue.lt': t.Optional(t.String()),
    'trading_venue.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 10 })),
    sort: t.Optional(t.String({ default: 'product_code.asc' })),
  }),
  get_futures_v1_schedulesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        event: t.Optional(
          t.String({ description: 'The type of session on the given trading date.' }),
        ),
        product_code: t.Optional(
          t.String({ description: 'The product code of the futures contract.' }),
        ),
        product_name: t.Optional(
          t.String({
            description: 'The name of the futures product to which this schedule applies.',
          }),
        ),
        session_end_date: t.Optional(
          t.Date({
            description:
              'The session end date for the schedules (also known as the trading date). This field is optional and can be used to filter results by a specific session end date. If left blank, schedules for all dates will be returned. Note that trading sessions end at 5 PM Central Time, so a session ending at 5 PM CT on January 1st would have a session_end_date of 2025-01-01.',
          }),
        ),
        timestamp: t.Optional(t.Date({ description: 'The timestamp for the given market event.' })),
        trading_venue: t.Optional(
          t.String({
            description:
              "The trading venue (MIC) for the exchange on which this schedule's product trades.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_futures_v1_schedulesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_futures_v1_snapshotQuery: t.Object({
    product_code: t.Optional(t.String()),
    'product_code.any_of': t.Optional(t.String()),
    'product_code.gt': t.Optional(t.String()),
    'product_code.gte': t.Optional(t.String()),
    'product_code.lt': t.Optional(t.String()),
    'product_code.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'ticker.asc' })),
  }),
  get_futures_v1_snapshotResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        details: t.Object({
          product_code: t.Optional(t.String()),
          settlement_date: t.Optional(
            t.Date({ description: 'The day that this contract is settled.' }),
          ),
          ticker: t.Optional(t.String()),
        }),
        last_minute: t.Optional(
          t.Object({
            close: t.Optional(
              t.Number({
                format: 'double',
                description: 'The price at the end of the minute bar.',
              }),
            ),
            high: t.Optional(
              t.Number({
                format: 'double',
                description: 'The highest price reached in the minute bar.',
              }),
            ),
            last_updated: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The timestamp indicating the most recent update to the minute bar.',
              }),
            ),
            low: t.Optional(
              t.Number({
                format: 'double',
                description: 'The lowest price reached in the minute bar.',
              }),
            ),
            open: t.Optional(
              t.Number({
                format: 'double',
                description: 'The opening price at the start of the minute bar.',
              }),
            ),
            timeframe: t.Optional(
              t.String({
                description:
                  'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
              }),
            ),
            volume: t.Optional(
              t.Number({
                format: 'double',
                description: 'The number of contracts traded in the minute bar.',
              }),
            ),
          }),
        ),
        last_quote: t.Optional(
          t.Object({
            ask: t.Optional(
              t.Number({
                format: 'double',
                description: 'The lowest price a seller is willing to accept.',
              }),
            ),
            ask_size: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The number of contracts available at the ask price.',
              }),
            ),
            ask_timestamp: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The time when the best ask price was last updated.',
              }),
            ),
            bid: t.Optional(
              t.Number({
                format: 'double',
                description: 'The highest price a buyer is willing to pay.',
              }),
            ),
            bid_size: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The number of contracts available at the bid price.',
              }),
            ),
            bid_timestamp: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The time when the best bid price was last updated.',
              }),
            ),
            last_updated: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'The time when the quote was generated at the exchange to nanosecond precision.',
              }),
            ),
            timeframe: t.Optional(
              t.String({
                description:
                  'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
              }),
            ),
          }),
        ),
        last_trade: t.Optional(
          t.Object({
            last_updated: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'The time when the trade was generated at the exchange to nanosecond precision.',
              }),
            ),
            price: t.Optional(
              t.Number({
                format: 'double',
                description:
                  'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
              }),
            ),
            size: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'The total number of contracts exchanged between buyers and sellers on a given trade.',
              }),
            ),
            timeframe: t.Optional(
              t.String({
                description:
                  'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
              }),
            ),
          }),
        ),
        session: t.Optional(
          t.Object({
            change: t.Optional(
              t.Number({
                format: 'double',
                description: 'The change in price during this session.',
              }),
            ),
            change_percent: t.Optional(
              t.Number({
                format: 'double',
                description: 'The percentage change in price during this session.',
              }),
            ),
            close: t.Optional(
              t.Number({ format: 'double', description: 'The price at the end of the session.' }),
            ),
            high: t.Optional(
              t.Number({
                format: 'double',
                description: 'The highest price reached in the session.',
              }),
            ),
            low: t.Optional(
              t.Number({
                format: 'double',
                description: 'The lowest price reached in the session.',
              }),
            ),
            open: t.Optional(
              t.Number({
                format: 'double',
                description: 'The opening price at the start of the session.',
              }),
            ),
            previous_settlement: t.Optional(
              t.Number({
                format: 'double',
                description: 'The settlement price of the previous session.',
              }),
            ),
            settlement_price: t.Optional(
              t.Number({
                format: 'double',
                description: 'The final settlement price at the end of the session.',
              }),
            ),
            volume: t.Optional(
              t.Number({
                format: 'double',
                description: 'The number of contracts traded in the session.',
              }),
            ),
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_futures_v1_snapshotResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_futures_v1_trades_tickerParams: t.Object({ ticker: t.String() }),
  get_futures_v1_trades_tickerQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    session_end_date: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 10 })),
    sort: t.Optional(t.String({ default: 'timestamp.desc' })),
  }),
  get_futures_v1_trades_tickerResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        channel: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The CME multicast channel this event was sourced from.',
        }),
        price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
          }),
        ),
        report_sequence: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The reporting sequence number.',
        }),
        sequence_number: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The unique sequence number assigned to this trade.',
        }),
        session_end_date: t.Optional(
          t.Date({
            description:
              'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
          }),
        ),
        size: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The total number of contracts exchanged between buyers and sellers on a given trade.',
          }),
        ),
        ticker: t.String({
          description:
            'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
        }),
        timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The time when the trade was generated at the exchange to nanosecond precision.',
        }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_futures_v1_trades_tickerResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type FuturesModel = {
  [k in keyof typeof FuturesModel]: UnwrapSchema<(typeof FuturesModel)[k]>
}
