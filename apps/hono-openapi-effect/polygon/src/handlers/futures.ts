import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const futuresHandler = new Hono()
  .get(
    '/futures/v1/aggs/:ticker',
    describeRoute({
      description: 'Get aggregates for a contract in a given time range.',
      operationId: 'AggregatesV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'b452e45b7eaad14151c3e1ce5129b558',
                results: [
                  {
                    close: 2874.2,
                    dollar_volume: 380717446,
                    high: 2877.1,
                    low: 2837.4,
                    open: 2850.4,
                    session_end_date: '2025-02-04',
                    settlement_price: 2875.8,
                    ticker: 'GCJ5',
                    transactions: 74262,
                    volume: 133127,
                    window_start: 1738540800000000000,
                  },
                  {
                    close: 2884.8,
                    dollar_volume: 448429944.1,
                    high: 2906,
                    low: 2870.1,
                    open: 2873.7,
                    session_end_date: '2025-02-05',
                    settlement_price: 2893,
                    ticker: 'GCJ5',
                    transactions: 83673,
                    volume: 155170,
                    window_start: 1738627200000000000,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, the URL to the next page of results.',
                      }),
                    ),
                    results: Schema.Array(
                      Schema.Struct({
                        close: Schema.Number.annotate({
                          description: 'The last price within the timeframe.',
                        }),
                        dollar_volume: Schema.Number.annotate({
                          description:
                            'The sum of price × size across all trades in the window, expressed in the contract\'s quoted price units, which are the same units as the bar\'s open, high, low, and close. Despite the field name, no contract multiplier is applied, so this is not a notional dollar value. See the <a href="/docs/rest/futures/products">Products endpoint</a> for contract multiplier details. Because dollar_volume is a raw sum, you can use it to compute a volume-weighted average price (VWAP) over any span of bars: sum dollar_volume across the bars in the window and divide by the summed volume.',
                        }),
                        high: Schema.Number.annotate({
                          description: 'The highest price within the timeframe.',
                        }),
                        low: Schema.Number.annotate({
                          description: 'The lowest price within the timeframe.',
                        }),
                        open: Schema.Number.annotate({
                          description: 'The opening price within the timeframe.',
                        }),
                        session_end_date: Schema.String.annotate({
                          description:
                            "Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format. Sessions are named by this end date, while window_start holds the session's start date, which for session candles is the day before.",
                        }),
                        settlement_price: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The price the contract settled at for this session. Included for session, week, month, quarter, and year candles; for multi-session candles it is the settlement of the final session in the period. Not returned for intraday candles (sec, min, hour).',
                          }),
                        ),
                        ticker: Schema.String.annotate({
                          description: 'The ticker for the contract.',
                        }),
                        transactions: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              'The number of transactions that occurred within the timeframe.',
                          }),
                        volume: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              'The number of contracts that traded within the timeframe.',
                          }),
                        window_start: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              'The timestamp of the beginning of the candlestick’s aggregation window.',
                          }),
                      }),
                    ),
                    status: Schema.String.annotate({ description: 'The status of the response.' }),
                  }),
                ),
              ),
            },
          },
          description: 'A list of aggregates.',
        },
      },
      summary: 'Aggregates',
      tags: ['futures:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'The Contracts API provides a single source for discovering all listed futures contracts and retrieving complete contract specifications. You can query the full contract index with filters for product code, trade dates, active status, and date, returning key attributes such as ticker, first and last trade dates, days to maturity, exchange code, and order quantity limits in paginated form. The same API also returns the full specification for a single contract, including settlement dates, tick sizes, and other trading and risk related fields. Point-in-time lookups allow you to reconstruct the exact contract definition that applied on any given day.\n\nUse Cases: Historical research, trading system integration, portfolio workflows, risk management.',
      operationId: 'get_futures_v1_contracts',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/futures/v1/contracts?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: '000a000a0a0a000a0a0aa00a0a0000a0',
                results: [
                  {
                    active: true,
                    date: '2026-10-07',
                    days_to_maturity: 72,
                    first_trade_date: '2021-09-17',
                    group_code: 'ES',
                    last_trade_date: '2026-12-18',
                    max_order_quantity: 3000,
                    min_order_quantity: 1,
                    name: 'ESZ6 Future',
                    product_code: 'ES',
                    provider_id: 'H3ZLPMESGCUM',
                    provider_product_id: 'VGQ4V6NVXLBW',
                    settlement_date: '2026-12-18',
                    settlement_tick_size: 0.25,
                    spread_tick_size: 0.01,
                    ticker: 'ESZ6',
                    trade_tick_size: 0.25,
                    trading_venue: 'XCME',
                    type: 'single',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        active: Schema.Boolean.annotate({
                          description:
                            'Whether or not a given contract was tradeable at the given point in time. Active is true when (first_trade_date <= date <= last_trade_date) and false otherwise.',
                        }),
                        date: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({
                          description:
                            'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about contracts for the specified day.',
                        }),
                        days_to_maturity: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                "The number of calendar days between the 'date' and the contract's final settlement date.",
                            }),
                        ),
                        first_trade_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'The first day on which the contract was tradeable.',
                          }),
                        ),
                        group_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'An identifier used to identify logical groups of products. The group_code is only populated for contracts listed for trading on CME Globex.',
                          }),
                        ),
                        last_trade_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'The last day on which the contract was tradeable.',
                          }),
                        ),
                        max_order_quantity: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({ description: 'The maximum order quantity.' }),
                        ),
                        min_order_quantity: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({ description: 'The minimum order quantity.' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The name of this contract.' }),
                        ),
                        product_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The identifier for the contract's product.",
                          }),
                        ),
                        provider_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A unique identifier for the contract assigned by the data provider. Note that this value is null for historical data (pre-2025-03-12).',
                          }),
                        ),
                        provider_product_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A unique identifier for the product to which a contract, or contracts, belongs. Note that this value is null for historical data (pre-2025-03-12).',
                          }),
                        ),
                        settlement_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({ description: 'The date on which this contract settles.' }),
                        ),
                        settlement_tick_size: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'The tick size for settlement.' }),
                        ),
                        spread_tick_size: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'The tick size for spreads.' }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The ticker for the contract.' }),
                        ),
                        trade_tick_size: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'The tick size for trades.' }),
                        ),
                        trading_venue: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The trading venue (MIC) for the exchange on which this contract trades.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The type of contract, one of 'single' or 'combo'. Leaving this filter blank will query for contracts where type is 'single', 'combo' or empty. This field only exists on contracts as of 2025-03-12 and later. It will be null when date < 2025-03-12.",
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      summary: 'futures contracts API',
      tags: ['us_futures'],
    }),
    validator(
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
    describeRoute({
      description:
        'US futures exchanges and trading venues including major derivatives exchanges (CME, CBOT, NYMEX, COMEX) and other futures market infrastructure for commodity, financial, and other derivative contract trading.',
      operationId: 'get_futures_v1_exchanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    acronym: 'CME',
                    id: '4',
                    locale: 'US',
                    mic: 'XCME',
                    name: 'Chicago Mercantile Exchange',
                    operating_mic: 'XCME',
                    type: 'exchange',
                    url: 'https://cmegroup.com',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        acronym: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Well-known acronym for the exchange (e.g., 'CME', 'NYMEX', 'CBOT', 'COMEX').",
                          }),
                        ),
                        id: Schema.String.annotate({
                          description:
                            'Numeric identifier for the futures exchange or trading venue.',
                        }),
                        locale: Schema.String.annotate({
                          description: 'Geographic location code where the exchange operates.',
                        }),
                        mic: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the futures market.',
                          }),
                        ),
                        name: Schema.String.annotate({
                          description:
                            "Full official name of the futures exchange (e.g., 'Chicago Mercantile Exchange', 'New York Mercantile Exchange').",
                        }),
                        operating_mic: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Operating Market Identifier Code for the futures exchange.',
                          }),
                        ),
                        type: Schema.String.annotate({
                          description:
                            "Type of venue - 'exchange' for futures exchanges and derivatives trading platforms.",
                        }),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Official website URL of the futures exchange organization.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_futures'],
    }),
    validator(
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
    describeRoute({
      description:
        'Retrieve the current market status for a specific product or products. This endpoint returns real-time indicators, such as open, pause, close, for futures products, along with the corresponding exchange and product codes and an evaluation timestamp. This information enables users to monitor operational conditions and adjust their trading strategies accordingly.\n\nUse Cases: Real-time monitoring, algorithm scheduling, UI updates, operational planning.',
      operationId: 'get_futures_v1_market-status',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '445ebfcfe5bb4b688b7971e1600c952d',
                results: [
                  {
                    market_event: 'open',
                    name: 'ERCOT North 345 kV Hub Day-Ahead 5 MW Off-Peak Futures',
                    product_code: 'ERL',
                    session_end_date: '2025-12-05',
                    timestamp: '2025-12-04T23:00:00+00:00',
                    trading_venue: 'XNYM',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        market_event: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The current status of the market for the product.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the futures product.',
                          }),
                        ),
                        product_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The product code of the futures contracts for which you want statuses.',
                          }),
                        ),
                        session_end_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({ description: 'The trading date for the current session.' }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The timestamp for the given market event.',
                          }),
                        ),
                        trading_venue: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The trading venue (MIC) for the exchange on which the corresponding product trades.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      summary: 'Market Status API',
      tags: ['us_futures'],
    }),
    validator(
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
    describeRoute({
      description:
        'The Products API is a unified source for discovering all supported futures products and retrieving full product specifications. It returns the complete product universe with product codes, names, exchange identifiers, sector and asset class classifications, product type, settlement method, and pricing and quotation details. You can filter by name, exchange, sector, asset class, product type, or date to capture the product set or product definition that existed at a specific point in time. It also retrieves the full specification for a single product, supporting accurate system configuration, analytics, trading workflows, and historical reconciliation.\n\nUse Cases: Product specification, historical product checks, risk management, trading system integration.',
      operationId: 'get_futures_v1_products',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/futures/v1/products?cursor=YXA9MTAwJmFzPSZhc19vZj0yMDI1LTA3LTA3JmxpbWl0PTEwMCZzb3J0PW5hbWUuYXNj',
                request_id: '000a000a0a0a000a0a0aa00a0a0000a0',
                results: [
                  {
                    asset_class: 'commodity',
                    asset_sub_class: 'energy',
                    clearing_symbol: 'EBF',
                    clearing_venue: 'NYMEX',
                    date: '2025-07-07',
                    last_updated: '2025-02-22',
                    name: '1% Fuel Oil Barges FOB Rdam (Platts) vs. 1% Fuel Oil Cargoes FOB NWE (Platts) BALMO Futures',
                    price_quotation: 'U.S. dollars and cents per metric ton',
                    product_code: 'EBE',
                    provider_id: '5JRWE35UYLDP',
                    sector: 'refined_products',
                    settlement_currency_code: 'USD',
                    settlement_method: 'financially_settled',
                    settlement_type: 'cash',
                    sub_sector: 'european',
                    trade_currency_code: 'USD',
                    trading_venue: 'XNYM',
                    type: 'single',
                    unit_of_measure: 'MTONS',
                    unit_of_measure_qty: 1000,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        asset_class: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The asset class to which the product belongs.',
                          }),
                        ),
                        asset_sub_class: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The asset sub-class to which the product belongs.',
                          }),
                        ),
                        clearing_symbol: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The clearing symbol assigned to this product by the exchange's clearing house.",
                          }),
                        ),
                        clearing_venue: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The exchange identifier for the clearing house that clears this product's contracts.",
                          }),
                        ),
                        date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date string in the format YYYY-MM-DD. This parameter will return point-in-time information about products for the specified day.',
                          }),
                        ),
                        last_updated: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The date and time at which this product was last updated.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The full name of the product.' }),
                        ),
                        price_quotation: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The quoted price for this product.',
                          }),
                        ),
                        product_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier for the product.',
                          }),
                        ),
                        provider_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A unique identifier for the product assigned by the data provider. Can be used to distinguish products that share a product code.',
                          }),
                        ),
                        sector: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The sector to which the product belongs.',
                          }),
                        ),
                        settlement_currency_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The currency in which this product settles.',
                          }),
                        ),
                        settlement_method: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The method of settlement for this product (Financially Settled or Deliverable).',
                          }),
                        ),
                        settlement_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The type of settlement for this product.',
                          }),
                        ),
                        strategy_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The strategy type for combo products (e.g. calendar, butterfly, strip). Null for single products.',
                          }),
                        ),
                        sub_sector: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The sub-sector to which the product belongs.',
                          }),
                        ),
                        trade_currency_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The currency in which this product's contracts trade.",
                          }),
                        ),
                        trading_venue: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The trading venue (MIC) for the exchange on which this product's contracts trade.",
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The type of product, one of 'single' or 'combo'. Leaving this filter blank will query for both 'single' and 'combo' types.",
                          }),
                        ),
                        unit_of_measure: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The unit of measure for this product.',
                          }),
                        ),
                        unit_of_measure_qty: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'The quantity of the unit of measure for this product.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      summary: 'Futures Products API',
      tags: ['us_futures'],
    }),
    validator(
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
    describeRoute({
      description:
        'Retrieve quote data for a specified futures contract ticker. Each record includes the best bid and offer prices, sizes, and timestamps, reflecting the prevailing quote environment at each moment. This endpoint supports detailed analysis of price dynamics and liquidity conditions to inform trading decisions and market research.\n\nUse Cases: Liquidity analysis, price discovery, trading strategy refinement, market research.',
      operationId: 'get_futures_v1_quotes_ticker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/futures/v1/quotes/GCJ5?cursor=YXA9MTczNDQ2MDIzMDcwODEyNjI4MSZhcz0mbGltaXQ9MTAwMCZzZXNzaW9uX2VuZF9kYXRlPTIwMjQtMTItMTcmc29ydD10aW1lc3RhbXAuZGVzYw',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: [
                  {
                    ask_size: 0,
                    ask_timestamp: 1734472800076125400,
                    bid_price: 2660,
                    bid_size: 1,
                    bid_timestamp: 1734472800076125400,
                    channel: 360,
                    report_sequence: 2250337,
                    sequence_number: 15357766,
                    session_end_date: '2024-12-17',
                    ticker: 'GCJ5',
                    timestamp: 1734472800076125400,
                  },
                  {
                    ask_price: 2686,
                    ask_size: 1,
                    ask_timestamp: 1734472770000588000,
                    bid_price: 2684.7,
                    bid_size: 1,
                    bid_timestamp: 1734472736352455200,
                    channel: 360,
                    report_sequence: 2249866,
                    sequence_number: 15355476,
                    session_end_date: '2024-12-17',
                    ticker: 'GCJ5',
                    timestamp: 1734472770000588000,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        ask_price: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The ask price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
                          }),
                        ),
                        ask_size: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'The quote size represents the number of futures contracts available at the given ask price.',
                          }),
                        ),
                        ask_timestamp: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The time when the ask price was submitted to the exchange.',
                            }),
                        ),
                        bid_price: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The bid price is expressed per unit of the underlying asset, and you apply the contract multiplier to get the full contract value.',
                          }),
                        ),
                        bid_size: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'The quote size represents the number of futures contracts available at the given bid price.',
                          }),
                        ),
                        bid_timestamp: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The time when the bid price was submitted to the exchange.',
                            }),
                        ),
                        channel: Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'The CME multicast channel this event was sourced from.',
                        }),
                        report_sequence: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'The reporting sequence number.' }),
                        sequence_number: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              'The unique sequence number assigned to this quote by the exchange.',
                          }),
                        session_end_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
                          }),
                        ),
                        ticker: Schema.String.annotate({
                          description:
                            'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
                        }),
                        timestamp: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              'The time when the quote was generated at the exchange to nanosecond precision.',
                          }),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_futures'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'The Schedules API provides a unified way to retrieve trading schedules for futures markets, returning precise session open and close times, intraday breaks, and any adjustments for holidays or special events. You can filter schedules by session_end_date or retrieve the schedule for a single product using its product code. All times are returned in Coordinated Universal Time (UTC), making it straightforward to align trading, execution, and operational workflows across systems.\n\nUse Cases: Schedule planning, market analysis, strategy alignment, risk and operations management.',
      operationId: 'get_futures_v1_schedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.staging.massive.com/futures/v2/schedules?cursor=AQANA0VSTAIAAAEFAAEBAwACAQ0DRVJMAQ0ZMjAyNC0wNi0xMFQyMTowMDowMCswMDowMA==',
                request_id: 'a83620d1ec6a4cd5b84ea669e377fd47',
                results: [
                  {
                    event: 'pre_open',
                    product_code: 'ERL',
                    product_name: 'ERCOT North 345 kV Hub Day-Ahead 5 MW Off-Peak Futures',
                    session_end_date: '2024-06-10',
                    timestamp: '2024-06-09T21:00:00+00:00',
                    trading_venue: 'XNYM',
                  },
                  {
                    event: 'open',
                    product_code: 'ERL',
                    product_name: 'ERCOT North 345 kV Hub Day-Ahead 5 MW Off-Peak Futures',
                    session_end_date: '2024-06-10',
                    timestamp: '2024-06-09T22:00:00+00:00',
                    trading_venue: 'XNYM',
                  },
                  {
                    event: 'close',
                    product_code: 'ERL',
                    product_name: 'ERCOT North 345 kV Hub Day-Ahead 5 MW Off-Peak Futures',
                    session_end_date: '2024-06-10',
                    timestamp: '2024-06-10T21:00:00+00:00',
                    trading_venue: 'XNYM',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        event: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The type of session on the given trading date.',
                          }),
                        ),
                        product_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The product code of the futures contract.',
                          }),
                        ),
                        product_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The name of the futures product to which this schedule applies.',
                          }),
                        ),
                        session_end_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The session end date for the schedules (also known as the trading date). This field is optional and can be used to filter results by a specific session end date. If left blank, schedules for all dates will be returned. Note that trading sessions end at 5 PM Central Time, so a session ending at 5 PM CT on January 1st would have a session_end_date of 2025-01-01.',
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'The timestamp for the given market event.' }),
                        ),
                        trading_venue: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The trading venue (MIC) for the exchange on which this schedule's product trades.",
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      summary: 'Futures Schedules API',
      tags: ['us_futures'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve a snapshot of the most recent futures contract data.',
      operationId: 'get_futures_v1_snapshot',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                next_url: 'https://api.massive.com/futures/v1/snapshot?cursor=AQANAkNCBVNQ',
                request_id: 'c4d50f4801874e30b63e674b844cf51f',
                results: [
                  {
                    details: { settlement_date: 1753851600000000000 },
                    last_minute: {
                      close: 240.00000000000003,
                      high: 240.00000000000003,
                      last_updated: 1746045300000,
                      low: 240.00000000000003,
                      open: 240.00000000000003,
                      volume: 5,
                    },
                    last_quote: {
                      ask: 240.50000000000003,
                      ask_size: 3,
                      ask_timestamp: 1746036204386194000,
                      bid: 239.50000000000003,
                      bid_size: 2,
                      bid_timestamp: 1746035747932118000,
                      last_updated: 1746046798024234200,
                    },
                    last_trade: {
                      last_updated: 1746045242858242600,
                      price: 240.00000000000003,
                      size: 5,
                    },
                    product_code: 'CB',
                    session: {
                      change: 21.11,
                      change_percent: 0.09622134,
                      close: 240.00000000000003,
                      high: 241.00000000000003,
                      low: 240.00000000000003,
                      open: 240.00000000000003,
                      previous_settlement: 219.39,
                      settlement_price: 240.50000000000003,
                      volume: 55,
                    },
                    ticker: 'CBN5',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        details: Schema.Struct({
                          product_code: Schema.optionalKey(Schema.String),
                          settlement_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({ description: 'The day that this contract is settled.' }),
                          ),
                          ticker: Schema.optionalKey(Schema.String),
                        }),
                        last_minute: Schema.optionalKey(
                          Schema.Struct({
                            close: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The price at the end of the minute bar.',
                              }),
                            ),
                            high: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The highest price reached in the minute bar.',
                              }),
                            ),
                            last_updated: Schema.optionalKey(
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description:
                                    'The timestamp indicating the most recent update to the minute bar.',
                                }),
                            ),
                            low: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The lowest price reached in the minute bar.',
                              }),
                            ),
                            open: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The opening price at the start of the minute bar.',
                              }),
                            ),
                            timeframe: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                              }),
                            ),
                            volume: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of contracts traded in the minute bar.',
                              }),
                            ),
                          }),
                        ),
                        last_quote: Schema.optionalKey(
                          Schema.Struct({
                            ask: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The lowest price a seller is willing to accept.',
                              }),
                            ),
                            ask_size: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The number of contracts available at the ask price.',
                              }),
                            ),
                            ask_timestamp: Schema.optionalKey(
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'The time when the best ask price was last updated.',
                                }),
                            ),
                            bid: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The highest price a buyer is willing to pay.',
                              }),
                            ),
                            bid_size: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The number of contracts available at the bid price.',
                              }),
                            ),
                            bid_timestamp: Schema.optionalKey(
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'The time when the best bid price was last updated.',
                                }),
                            ),
                            last_updated: Schema.optionalKey(
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description:
                                    'The time when the quote was generated at the exchange to nanosecond precision.',
                                }),
                            ),
                            timeframe: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                              }),
                            ),
                          }),
                        ),
                        last_trade: Schema.optionalKey(
                          Schema.Struct({
                            last_updated: Schema.optionalKey(
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description:
                                    'The time when the trade was generated at the exchange to nanosecond precision.',
                                }),
                            ),
                            price: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
                              }),
                            ),
                            size: Schema.optionalKey(
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description:
                                    'The total number of contracts exchanged between buyers and sellers on a given trade.',
                                }),
                            ),
                            timeframe: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The timeliness of the data as determined by your subscription. One of REAL-TIME or DELAYED.',
                              }),
                            ),
                          }),
                        ),
                        session: Schema.optionalKey(
                          Schema.Struct({
                            change: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The change in price during this session.',
                              }),
                            ),
                            change_percent: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The percentage change in price during this session.',
                              }),
                            ),
                            close: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The price at the end of the session.',
                              }),
                            ),
                            high: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The highest price reached in the session.',
                              }),
                            ),
                            low: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The lowest price reached in the session.',
                              }),
                            ),
                            open: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The opening price at the start of the session.',
                              }),
                            ),
                            previous_settlement: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The settlement price of the previous session.',
                              }),
                            ),
                            settlement_price: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The final settlement price at the end of the session.',
                              }),
                            ),
                            volume: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of contracts traded in the session.',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      summary: 'futures_snapshot_v1 API',
      tags: ['us_futures'],
    }),
    validator(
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
    describeRoute({
      description:
        'Retrieve comprehensive, tick-level trade data for a specified futures contract ticker over a defined time range. Each record includes the trade price, size, session start date, and precise timestamps, capturing individual trade events throughout the period. This granular data is essential for constructing aggregated bars and performing detailed analyses of intraday price movements, making it a valuable tool for backtesting, algorithmic strategy development, and market research.\n\nUse Cases: Intraday analysis, algorithmic trading, backtesting, market research.',
      operationId: 'get_futures_v1_trades_ticker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.massive.com/futures/v1/trades/ESZ4?cursor=YXA9MTczNDQ3MDk3MDAwODU5OTI2MSZhcz0yNzIzNTI4MyZsaW1pdD0xMDAwJnNlc3Npb25fZW5kX2RhdGU9MjAyNC0xMi0xNyZzb3J0PXRpbWVzdGFtcC5kZXNj',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: [
                  {
                    price: 6052,
                    report_sequence: 12033289,
                    sequence_number: 27317882,
                    session_end_date: '2024-12-17',
                    size: 3,
                    ticker: 'ESZ4',
                    timestamp: 1734472799000509200,
                  },
                  {
                    price: 6051.75,
                    report_sequence: 12033276,
                    sequence_number: 27317863,
                    session_end_date: '2024-12-17',
                    size: 1,
                    ticker: 'ESZ4',
                    timestamp: 1734472798789679900,
                  },
                  {
                    price: 6052,
                    report_sequence: 12033255,
                    sequence_number: 27317826,
                    session_end_date: '2024-12-17',
                    size: 2,
                    ticker: 'ESZ4',
                    timestamp: 1734472797000893000,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        channel: Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'The CME multicast channel this event was sourced from.',
                        }),
                        price: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The price of the trade. This is the actual dollar value per whole contract of this trade. A trade of 100 contracts with a price of $2.00 would be worth a total dollar value of $200.00.',
                          }),
                        ),
                        report_sequence: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'The reporting sequence number.' }),
                        sequence_number: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description: 'The unique sequence number assigned to this trade.',
                          }),
                        session_end_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'Also known as the trading date, the date of the end of the trading session, in YYYY-MM-DD format.',
                          }),
                        ),
                        size: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description:
                                'The total number of contracts exchanged between buyers and sellers on a given trade.',
                            }),
                        ),
                        ticker: Schema.String.annotate({
                          description:
                            'The futures contract identifier, including the base symbol and contract expiration (e.g., GCJ5 for the April 2025 gold contract).',
                        }),
                        timestamp: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description:
                              'The time when the trade was generated at the exchange to nanosecond precision.',
                          }),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_futures'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    validator(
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
