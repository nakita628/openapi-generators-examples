import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountSchema,
  OrderSchema,
  OcoOrderSchema,
  OrderDetailsSchema,
  OrderResponseAckSchema,
  OrderResponseResultSchema,
  OrderResponseFullSchema,
  BookTickerListSchema,
  BookTickerSchema,
  PriceTickerListSchema,
  PriceTickerSchema,
  TickerListSchema,
  TickerSchema,
  DayTickerListSchema,
  DayTickerSchema,
  MyTradeSchema,
  TradeSchema,
  AggTradeSchema,
  ErrorSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v3/ping',
    describeRoute({
      summary: 'Test Connectivity',
      description: 'Test connectivity to the Rest API.\n\nWeight(IP): 1',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/time',
    describeRoute({
      summary: 'Check Server Time',
      description:
        'Test connectivity to the Rest API and get the current server time.\n\nWeight(IP): 1',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Binance server UTC timestamp',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    serverTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1499827319559] }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/exchangeInfo',
    describeRoute({
      summary: 'Exchange Information',
      description:
        'Current exchange trading rules and symbol information\n\n- If any symbol provided in either symbol or symbols do not exist, the endpoint will throw an error.\n- All parameters are optional.\n- permissions can support single or multiple values (e.g. SPOT, ["MARGIN","LEVERAGED"])\n- If permissions parameter not provided, the default values will be ["SPOT","MARGIN","LEVERAGED"].\n  - To display all permissions you need to specify them explicitly. (e.g. SPOT, MARGIN,...)\n\nExamples of Symbol Permissions Interpretation from the Response:\n- [["A","B"]] means you may place an order if your account has either permission "A" or permission "B".\n- [["A"],["B"]] means you can place an order if your account has permission "A" and permission "B".\n- [["A"],["B","C"]] means you can place an order if your account has permission "A" and permission "B" or permission "C". (Inclusive or is applied here, not exclusive or, so your account may have both permission "B" and permission "C".)\n\nWeight(IP): 10',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Current exchange trading rules and symbol information',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    timezone: Schema.String.annotate({ jsonSchemaExamples: ['UTC'] }),
                    serverTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1592882214236] }),
                    rateLimits: Schema.Array(
                      Schema.Struct({
                        rateLimitType: Schema.String.annotate({
                          jsonSchemaExamples: ['REQUEST_WEIGHT'],
                        }),
                        interval: Schema.String.annotate({ jsonSchemaExamples: ['MINUTE'] }),
                        intervalNum: Schema.Number.check(Schema.isInt32()).annotate({
                          jsonSchemaExamples: [1],
                        }),
                        limit: Schema.Number.check(Schema.isInt32()).annotate({
                          jsonSchemaExamples: [1200],
                        }),
                      }),
                    ),
                    exchangeFilters: Schema.Array(Schema.Struct({})),
                    symbols: Schema.Array(
                      Schema.Struct({
                        symbol: Schema.String.annotate({ jsonSchemaExamples: ['ETHBTC'] }),
                        status: Schema.String.annotate({ jsonSchemaExamples: ['TRADING'] }),
                        baseAsset: Schema.String.annotate({ jsonSchemaExamples: ['ETH'] }),
                        baseAssetPrecision: Schema.Number.check(Schema.isInt32()).annotate({
                          jsonSchemaExamples: [8],
                        }),
                        quoteAsset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
                        quoteAssetPrecision: Schema.Number.check(Schema.isInt32()).annotate({
                          jsonSchemaExamples: [8],
                        }),
                        baseCommissionPrecision: Schema.Number.check(Schema.isInt32()).annotate({
                          jsonSchemaExamples: [8],
                        }),
                        quoteCommissionPrecision: Schema.Number.check(Schema.isInt32()).annotate({
                          jsonSchemaExamples: [8],
                        }),
                        orderTypes: Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
                        ),
                        icebergAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                        ocoAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                        otoAllowed: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        quoteOrderQtyMarketAllowed: Schema.Boolean.annotate({
                          jsonSchemaExamples: [true],
                        }),
                        allowTrailingStop: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        cancelReplaceAllowed: Schema.Boolean.annotate({
                          jsonSchemaExamples: [true],
                        }),
                        isSpotTradingAllowed: Schema.Boolean.annotate({
                          jsonSchemaExamples: [true],
                        }),
                        isMarginTradingAllowed: Schema.Boolean.annotate({
                          jsonSchemaExamples: [true],
                        }),
                        filters: Schema.Array(
                          Schema.Struct({
                            filterType: Schema.String.annotate({
                              jsonSchemaExamples: ['PRICE_FILTER'],
                            }),
                            minPrice: Schema.String.annotate({
                              jsonSchemaExamples: ['0.00000100'],
                            }),
                            maxPrice: Schema.String.annotate({
                              jsonSchemaExamples: ['100000.00000000'],
                            }),
                            tickSize: Schema.String.annotate({
                              jsonSchemaExamples: ['0.00000100'],
                            }),
                          }),
                        ),
                        permissions: Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['SPOT'] }),
                        ),
                        permissionSets: Schema.Array(
                          Schema.Array(
                            Schema.String.annotate({ jsonSchemaExamples: [['SPOT', 'MARGIN']] }),
                          ),
                        ),
                        defaultSelfTradePreventionMode: Schema.String.annotate({
                          jsonSchemaExamples: ['NONE'],
                        }),
                        allowedSelfTradePreventionModes: Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
          permissions: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/depth',
    describeRoute({
      summary: 'Order Book',
      description:
        '| Limit               | Weight(IP)  |\n|---------------------|-------------|\n| 1-100               | 5           |\n| 101-500             | 25          |\n| 501-1000            | 50          |\n| 1001-5000           | 250         |',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Order book',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    lastUpdateId: Schema.Union([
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
                      ),
                    bids: Schema.Array(Schema.Array(Schema.String)),
                    asks: Schema.Array(Schema.Array(Schema.String)),
                  }),
                ),
              ),
              example: {
                lastUpdateId: 1027024,
                bids: [['4.00000000', '431.00000000']],
                asks: [['4.00000200', '12.00000000']],
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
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
            .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/trades',
    describeRoute({
      summary: 'Recent Trades List',
      description: 'Get recent trades.\n\nWeight(IP): 10',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Trade list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TradeSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/historicalTrades',
    describeRoute({
      summary: 'Old Trade Lookup',
      description: 'Get older market trades.\n\nWeight(IP): 10',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Trade list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TradeSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          fromId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/aggTrades',
    describeRoute({
      summary: 'Compressed/Aggregate Trades List',
      description:
        "Get compressed, aggregate trades. Trades that fill at the time, from the same order, with the same price will have the quantity aggregated.\n- If `fromId`, `startTime`, and `endTime` are not sent, the most recent aggregate trades will be returned.\n- Note that if a trade has the following values, this was a duplicate aggregate trade and marked as invalid:\n\n  p = '0' // price\n\n  q = '0' // qty\n\n  f = -1 // ﬁrst_trade_id\n\n  l = -1 // last_trade_id\n\nWeight(IP): 2",
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Trade list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AggTradeSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          fromId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/klines',
    describeRoute({
      summary: 'Kline/Candlestick Data',
      description:
        'Kline/candlestick bars for a symbol.\nKlines are uniquely identified by their open time.\n\n- If `startTime` and `endTime` are not sent, the most recent klines are returned.\n\nWeight(IP): 2',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Kline data',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Array(
                      Schema.Union([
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
                          ),
                        Schema.String,
                      ]),
                    ).annotate({
                      jsonSchemaExamples: [
                        [
                          1499040000000,
                          '0.01634790',
                          '0.80000000',
                          '0.01575800',
                          '0.01577100',
                          '148976.11427815',
                          1499644799999,
                          '2434.19055334',
                          308,
                          '1756.87402397',
                          '28.46694368',
                          '17928899.62484339',
                        ],
                      ],
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          interval: Schema.Literals([
            '1s',
            '1m',
            '3m',
            '5m',
            '15m',
            '30m',
            '1h',
            '2h',
            '4h',
            '6h',
            '8h',
            '12h',
            '1d',
            '3d',
            '1w',
            '1M',
          ]).annotate({ jsonSchemaExamples: ['"1m"'] }),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          timeZone: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/uiKlines',
    describeRoute({
      summary: 'UIKlines',
      description:
        'The request is similar to klines having the same parameters and response.\n\nuiKlines return modified kline data, optimized for presentation of candlestick charts.\n\nWeight(IP): 2',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'UIKline data',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Array(
                      Schema.Union([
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
                          ),
                        Schema.String,
                      ]),
                    ).annotate({
                      jsonSchemaExamples: [
                        [
                          1499040000000,
                          '0.01634790',
                          '0.80000000',
                          '0.01575800',
                          '0.01577100',
                          '148976.11427815',
                          1499644799999,
                          '2434.19055334',
                          308,
                          '1756.87402397',
                          '28.46694368',
                          '0',
                        ],
                      ],
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          interval: Schema.Literals([
            '1s',
            '1m',
            '3m',
            '5m',
            '15m',
            '30m',
            '1h',
            '2h',
            '4h',
            '6h',
            '8h',
            '12h',
            '1d',
            '3d',
            '1w',
            '1M',
          ]).annotate({ jsonSchemaExamples: ['"1m"'] }),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          timeZone: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/avgPrice',
    describeRoute({
      summary: 'Current Average Price',
      description: 'Current average price for a symbol.\n\nWeight(IP): 2',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Average price',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mins: Schema.Union([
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
                        description: 'Average price interval (in minutes)',
                        jsonSchemaExamples: [5],
                      }),
                    price: Schema.String.annotate({
                      description: 'Average price',
                      jsonSchemaExamples: ['9.35751834'],
                    }),
                    closeTime: Schema.Union([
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
                        description: 'Last trade time',
                        jsonSchemaExamples: [1694061154503],
                      }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker/24hr',
    describeRoute({
      summary: '24hr Ticker Price Change Statistics',
      description:
        '24 hour rolling window price change statistics. Careful when accessing this with no symbol.\n\n- If the symbol is not sent, tickers for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `80` when the symbol parameter is omitted;',
      tags: ['Market'],
      responses: {
        '200': {
          description: '24hr ticker',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([TickerSchema, TickerListSchema])),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['FULL', 'MINI']).annotate({ jsonSchemaExamples: ['FULL'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker/tradingDay',
    describeRoute({
      summary: 'Trading Day Ticker',
      description:
        'Price change statistics for a trading day.\n\nNotes:\n- Supported values for timeZone:\n  - Hours and minutes (e.g. -1:00, 05:45)\n  - Only hours (e.g. 0, 8, 4)\n\nWeight:\n- `4` for each requested symbol.\n- The weight for this request will cap at `200` once the number of symbols in the request is more than `50`.',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Trading day ticker',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([DayTickerSchema, DayTickerListSchema])),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
          timeZone: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals(['FULL', 'MINI']).annotate({ jsonSchemaExamples: ['FULL'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker/price',
    describeRoute({
      summary: 'Symbol Price Ticker',
      description:
        'Latest price for a symbol or symbols.\n\n- If the symbol is not sent, prices for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `4` when the symbol parameter is omitted;',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Price ticker',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([PriceTickerSchema, PriceTickerListSchema])),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker/bookTicker',
    describeRoute({
      summary: 'Symbol Order Book Ticker',
      description:
        'Best price/qty on the order book for a symbol or symbols.\n\n- If the symbol is not sent, bookTickers for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `4` when the symbol parameter is omitted;',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Order book ticker',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([BookTickerSchema, BookTickerListSchema])),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker',
    describeRoute({
      summary: 'Rolling window price change statistics',
      description:
        'The window used to compute statistics is typically slightly wider than requested windowSize.\n\nopenTime for /api/v3/ticker always starts on a minute, while the closeTime is the current time of the request. As such, the effective window might be up to 1 minute wider than requested.\n\nE.g. If the closeTime is 1641287867099 (January 04, 2022 09:17:47:099 UTC) , and the windowSize is 1d. the openTime will be: 1641201420000 (January 3, 2022, 09:17:00 UTC)\n\nWeight(IP): 4 for each requested symbol regardless of windowSize.\n\nThe weight for this request will cap at 200 once the number of symbols in the request is more than 50.',
      tags: ['Market'],
      responses: {
        '200': {
          description: 'Rolling price ticker',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
                    priceChange: Schema.String.annotate({ jsonSchemaExamples: ['-8.00000000'] }),
                    priceChangePercent: Schema.String.annotate({ jsonSchemaExamples: ['-88.889'] }),
                    weightedAvgPrice: Schema.String.annotate({
                      jsonSchemaExamples: ['2.60427807'],
                    }),
                    openPrice: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
                    highPrice: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
                    lowPrice: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
                    lastPrice: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
                    volume: Schema.String.annotate({ jsonSchemaExamples: ['187.00000000'] }),
                    quoteVolume: Schema.String.annotate({ jsonSchemaExamples: ['487.00000000'] }),
                    openTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1641859200000] }),
                    closeTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1642031999999] }),
                    firstId: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [0] }),
                    lastId: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [60] }),
                    count: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [61] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
          ),
          windowSize: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/order/test',
    describeRoute({
      summary: 'Test New Order (TRADE)',
      description:
        'Test new order creation and signature/recvWindow long.\nCreates and validates a new order but does not send it into the matching engine.\n\nWeight(IP):\n  - Without computeCommissionRates: `1`\n  - With computeCommissionRates: `20`',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          quoteOrderQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          price: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [219] }),
          ),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          strategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          stopPrice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [221.01] }),
          ),
          trailingDelta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          icebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          computeCommissionRates: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/order',
    describeRoute({
      summary: 'Query Order (USER_DATA)',
      description:
        "Check an order's status.\n\n- Either `orderId` or `origClientOrderId` must be sent.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 4",
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Order details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailsSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          origClientOrderId: Schema.optionalKey(Schema.String),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/order',
    describeRoute({
      summary: 'New Order (TRADE)',
      description:
        'Send in a new order.\n\n- `LIMIT_MAKER` are `LIMIT` orders that will be rejected if they would immediately match and trade as a taker.\n- `STOP_LOSS` and `TAKE_PROFIT` will execute a `MARKET` order when the `stopPrice` is reached.\n- Any `LIMIT` or `LIMIT_MAKER` type order can be made an iceberg order by sending an `icebergQty`.\n- Any order with an `icebergQty` MUST have `timeInForce` set to `GTC`.\n- `MARKET` orders using `quantity` specifies how much a user wants to buy or sell based on the market price.\n- `MARKET` orders using `quoteOrderQty` specifies the amount the user wants to spend (when buying) or receive (when selling) of the quote asset; the correct quantity will be determined based on the market liquidity and `quoteOrderQty`.\n- `MARKET` orders using `quoteOrderQty` will not break `LOT_SIZE` filter rules; the order will execute a quantity that will have the notional value as close as possible to `quoteOrderQty`.\n- same `newClientOrderId` can be accepted only when the previous one is filled, otherwise the order will be rejected.\n\nTrigger order price rules against market price for both `MARKET` and `LIMIT` versions:\n\n- Price above market price: `STOP_LOSS` `BUY`, `TAKE_PROFIT` `SELL`\n- Price below market price: `STOP_LOSS` `SELL`, `TAKE_PROFIT` `BUY`\n\n\nWeight(IP): 1',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Order result',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    OrderResponseAckSchema,
                    OrderResponseResultSchema,
                    OrderResponseFullSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          quoteOrderQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          price: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [219] }),
          ),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          strategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          stopPrice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [221.01] }),
          ),
          trailingDelta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          icebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/order',
    describeRoute({
      summary: 'Cancel Order (TRADE)',
      description:
        'Cancel an active order.\n\nEither `orderId` or `origClientOrderId` must be sent.\n\nWeight(IP): 1',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cancelled order',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          origClientOrderId: Schema.optionalKey(Schema.String),
          newClientOrderId: Schema.optionalKey(Schema.String),
          cancelRestrictions: Schema.optionalKey(
            Schema.Literals(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']).annotate({
              jsonSchemaExamples: ['ONLY_NEW'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/order/cancelReplace',
    describeRoute({
      summary: 'Cancel an Existing Order and Send a New Order (Trade)',
      description:
        'Cancels an existing order and places a new order on the same symbol.\n\nFilters and Order Count are evaluated before the processing of the cancellation and order placement occurs.\n\nA new order that was not attempted (i.e. when newOrderResult: NOT_ATTEMPTED), will still increase the order count by 1.\n\nWeight(IP): 1',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Operation details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cancelResult: Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
                    newOrderResult: Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
                    cancelResponse: Schema.Struct({
                      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
                      origClientOrderId: Schema.String.annotate({
                        jsonSchemaExamples: ['DnLo3vTAQcjha43lAZhZ0y'],
                      }),
                      orderId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [9] }),
                      orderListId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [-1] }),
                      clientOrderId: Schema.String.annotate({
                        jsonSchemaExamples: ['osxN3JXAtJvKvCqGeMWMVR'],
                      }),
                      price: Schema.String.annotate({ jsonSchemaExamples: ['0.01000000'] }),
                      origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.000100'] }),
                      executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
                      cummulativeQuoteQty: Schema.String.annotate({
                        jsonSchemaExamples: ['0.00000000'],
                      }),
                      status: Schema.String.annotate({ jsonSchemaExamples: ['CANCELED'] }),
                      timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
                      type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
                      side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
                      selfTradePreventionMode: Schema.String.annotate({
                        jsonSchemaExamples: ['NONE'],
                      }),
                      transactTime: Schema.optionalKey(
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
                          .annotate({ jsonSchemaExamples: [1507725176595] }),
                      ),
                    }),
                    newOrderResponse: Schema.Struct({
                      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
                      orderId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [10] }),
                      orderListId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [-1] }),
                      clientOrderId: Schema.String.annotate({
                        jsonSchemaExamples: ['wOceeeOzNORyLiQfw7jd8S'],
                      }),
                      transactTime: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1652928801803] }),
                      price: Schema.String.annotate({ jsonSchemaExamples: ['0.02000000'] }),
                      origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.040000'] }),
                      executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
                      cummulativeQuoteQty: Schema.String.annotate({
                        jsonSchemaExamples: ['0.00000000'],
                      }),
                      status: Schema.String.annotate({ jsonSchemaExamples: ['NEW'] }),
                      timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
                      type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
                      side: Schema.String.annotate({ jsonSchemaExamples: ['BUY'] }),
                      workingTime: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1669277163808] }),
                      fills: Schema.Array(Schema.String).check(Schema.isMaxLength(0)),
                      selfTradePreventionMode: Schema.String.annotate({
                        jsonSchemaExamples: ['NONE'],
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          cancelReplaceMode: Schema.String.annotate({ jsonSchemaExamples: ['STOP_ON_FAILURE'] }),
          cancelRestrictions: Schema.optionalKey(
            Schema.Literals(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']).annotate({
              jsonSchemaExamples: ['ONLY_NEW'],
            }),
          ),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          quoteOrderQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          price: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [219] }),
          ),
          cancelNewClientOrderId: Schema.optionalKey(Schema.String),
          cancelOrigClientOrderId: Schema.optionalKey(Schema.String),
          cancelOrderId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [12] }),
          ),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          strategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          stopPrice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [221.01] }),
          ),
          trailingDelta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          icebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/openOrders',
    describeRoute({
      summary: 'Current Open Orders (USER_DATA)',
      description:
        'Get all open orders on a symbol. Careful when accessing this with no symbol.\n\nWeight(IP):\n- `6` for a single symbol;\n- `80` when the symbol parameter is omitted;',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Current open orders',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrderDetailsSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/openOrders',
    describeRoute({
      summary: 'Cancel all Open Orders on a Symbol (TRADE)',
      description:
        'Cancels all active orders on a symbol.\nThis includes OCO orders.\n\nWeight(IP): 1',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cancelled orders',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([OrderSchema, OcoOrderSchema])),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allOrders',
    describeRoute({
      summary: 'All Orders (USER_DATA)',
      description:
        'Get all account orders; active, canceled, or filled..\n\n- If `orderId` is set, it will get orders >= that `orderId`. Otherwise most recent orders are returned.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n- If `startTime` and/or `endTime` provided, `orderId` is not required\n\nWeight(IP): 20',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Current open orders',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrderDetailsSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/orderList/oco',
    describeRoute({
      summary: 'New Order list - OCO (TRADE)',
      description:
        'Send in an one-cancels-the-other (OCO) pair, where activation of one order immediately cancels the other.\n\n- An `OCO` has 2 orders called the above order and below order.\n- One of the orders must be a `LIMIT_MAKER` order and the other must be `STOP_LOSS` or`STOP_LOSS_LIMIT` order.\n- Price restrictions:\n    - If the `OCO` is on the `SELL` side: `LIMIT_MAKER` price > Last Traded Price > stopPrice\n    - If the `OCO` is on the `BUY` side: `LIMIT_MAKER` price < Last Traded Price < stopPrice\n- OCOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_ORDERS` filter, and the `MAX_NUM_ORDERS` filter.\n\nWeight(IP): 1',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'New OCO details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    orderListId: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1] }),
                    contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
                    listStatusType: Schema.String.annotate({
                      jsonSchemaExamples: ['EXEC_STARTED'],
                    }),
                    listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
                    listClientOrderId: Schema.String.annotate({
                      jsonSchemaExamples: ['lH1YDkuQKWiXVXHPSKYEIp'],
                    }),
                    transactionTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1710485608839] }),
                    symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
                    orders: Schema.Array(
                      Schema.Struct({
                        symbol: Schema.String,
                        orderId: Schema.Union([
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
                          ),
                        clientOrderId: Schema.String,
                      }).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              symbol: 'LTCBTC',
                              orderId: 10,
                              clientOrderId: '44nZvqpemY7sVYgPYbvPih',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 11,
                              clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK',
                            },
                          ],
                        ],
                      }),
                    ),
                    orderReports: Schema.Array(
                      Schema.Struct({
                        symbol: Schema.String,
                        orderId: Schema.Union([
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
                          ),
                        orderListId: Schema.Union([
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
                          ),
                        clientOrderId: Schema.String,
                        transactTime: Schema.Union([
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
                          ),
                        price: Schema.String,
                        origQty: Schema.String,
                        executedQty: Schema.String,
                        cummulativeQuoteQty: Schema.String,
                        status: Schema.String,
                        timeInForce: Schema.String,
                        type: Schema.String,
                        side: Schema.String,
                        stopPrice: Schema.String,
                        workingTime: Schema.Union([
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
                          ),
                        selfTradePreventionMode: Schema.String,
                      }),
                    ).annotate({
                      jsonSchemaExamples: [
                        [
                          {
                            symbol: 'LTCBTC',
                            orderId: 10,
                            orderListId: 1,
                            clientOrderId: '44nZvqpemY7sVYgPYbvPih',
                            transactTime: 1710485608839,
                            price: '1.000000',
                            origQty: '5.00000000',
                            executedQty: '0.000000',
                            cummulativeQuoteQty: '0.000000',
                            status: 'NEW',
                            timeInForce: 'GTC',
                            type: 'STOP_LOSS_LIMIT',
                            side: 'SELL',
                            stopPrice: '1.00000000',
                            workingTime: -1,
                            icebergQty: '1.00000000',
                            selfTradePreventionMode: 'NONE',
                          },
                          {
                            symbol: 'LTCBTC',
                            orderId: 11,
                            orderListId: 1,
                            clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK',
                            transactTime: 1710485608839,
                            price: '3.00000000',
                            origQty: '5.00000000',
                            executedQty: '0.000000',
                            cummulativeQuoteQty: '0.000000',
                            status: 'NEW',
                            timeInForce: 'GTC',
                            type: 'LIMIT_MAKER',
                            side: 'SELL',
                            workingTime: 1710485608839,
                            selfTradePreventionMode: 'NONE',
                          },
                        ],
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          listClientOrderId: Schema.optionalKey(Schema.String),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          quantity: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          aboveType: Schema.String,
          aboveClientOrderId: Schema.optionalKey(Schema.String),
          aboveIcebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          abovePrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          aboveStopPrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          aboveTrailingDelta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          aboveTimeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          aboveStrategyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          aboveStrategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          belowType: Schema.String,
          belowClientOrderId: Schema.optionalKey(Schema.String),
          belowIcebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          belowPrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          belowStopPrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          belowTrailingDelta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          belowTimeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          belowStrategyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          belowStrategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/orderList/oto',
    describeRoute({
      summary: 'New Order List - OTO (TRADE)',
      description:
        'Places an `OTO`.\n- An `OTO` (One-Triggers-the-Other) is an order list comprised of 2 orders.\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n- The second order is called the pending order. It can be any order type except for `MARKET` orders using parameter `quoteOrderQty`. The pending order is only placed on the order book when the working order gets fully filled.\n- If either the working order or the pending order is cancelled individually, the other order in the order list will also be canceled or expired.\n- When the order list is placed, if the working order gets immediately fully filled, the placement response will show the working order as `FILLED` but the pending order will still appear as `PENDING_NEW`. You need to query the status of the pending order again to see its updated status.\n- OTOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight: 1',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'New OTO details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    orderListId: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [0] }),
                    contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OTO'] }),
                    listStatusType: Schema.String.annotate({
                      jsonSchemaExamples: ['EXEC_STARTED'],
                    }),
                    listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
                    listClientOrderId: Schema.String.annotate({
                      jsonSchemaExamples: ['yl2ERtcar1o25zcWtqVBTC'],
                    }),
                    transactionTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1712289389158] }),
                    symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
                    orders: Schema.Array(
                      Schema.Struct({
                        symbol: Schema.String,
                        orderId: Schema.Union([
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
                          ),
                        clientOrderId: Schema.String,
                      }).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              symbol: 'LTCBTC',
                              orderId: 4,
                              clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 5,
                              clientOrderId: 'arLFo0zGJVDE69cvGBaU0d',
                            },
                          ],
                        ],
                      }),
                    ),
                    orderReports: Schema.Array(
                      Schema.Struct({
                        symbol: Schema.String,
                        orderId: Schema.Union([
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
                          ),
                        orderListId: Schema.Union([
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
                          ),
                        clientOrderId: Schema.String,
                        transactTime: Schema.Union([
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
                          ),
                        price: Schema.String,
                        origQty: Schema.String,
                        executedQty: Schema.String,
                        cummulativeQuoteQty: Schema.String,
                        status: Schema.String,
                        timeInForce: Schema.String,
                        type: Schema.String,
                        side: Schema.String,
                        workingTime: Schema.Union([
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
                          ),
                        selfTradePreventionMode: Schema.String,
                      }).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              symbol: 'LTCBTC',
                              orderId: 4,
                              orderListId: 0,
                              clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya',
                              transactTime: 1712289389158,
                              price: '1.000000',
                              origQty: '1.00000000',
                              executedQty: '0.00000000',
                              cummulativeQuoteQty: '0.00000000',
                              status: 'NEW',
                              timeInForce: 'GTC',
                              type: 'LIMIT',
                              side: 'SELL',
                              workingTime: 1712289389158,
                              selfTradePreventionMode: 'NONE',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 5,
                              orderListId: 0,
                              clientOrderId: 'arLFo0zGJVDE69cvGBaU0d',
                              transactTime: 1712289389158,
                              price: '0.00000000',
                              origQty: '5.00000000',
                              executedQty: '0.00000000',
                              cummulativeQuoteQty: '0.00000000',
                              status: 'PENDING_NEW',
                              timeInForce: 'GTC',
                              type: 'MARKET',
                              side: 'BUY',
                              workingTime: -1,
                              selfTradePreventionMode: 'NONE',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          listClientOrderId: Schema.optionalKey(Schema.String),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          workingType: Schema.Literals(['LIMIT', 'LIMIT_MAKER']),
          workingSide: Schema.Literals(['BUY', 'SELL']),
          workingClientOrderId: Schema.optionalKey(Schema.String),
          workingPrice: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          workingQuantity: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          workingIcebergQty: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          workingTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          workingStrategyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          workingStrategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          pendingType: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          pendingSide: Schema.Literals(['BUY', 'SELL']),
          pendingClientOrderId: Schema.optionalKey(Schema.String),
          pendingPrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingStopPrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingTrailingDelta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingQuantity: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          pendingIcebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          pendingStrategyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingStrategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/orderList/otoco',
    describeRoute({
      summary: 'New Order List - OTOCO (TRADE)',
      description:
        'Place an `OTOCO`.\n- An `OTOCO` (One-Triggers-One-Cancels-the-Other) is an order list comprised of 3 orders.\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n  - The behavior of the working order is the same as the `OTO`.\n- `OTOCO` has 2 pending orders (pending above and pending below), forming an `OCO` pair. The pending orders are only placed on the order book when the working order gets fully filled.\n  - The rules of the pending above and pending below follow the same rules as the Order List `OCO`.\n- OTOCOs add 3 orders against the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter, and `MAX_NUM_ORDERS` filter.\n\nWeight: 1',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'New OTOCO details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    orderListId: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1] }),
                    contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OTOCO'] }),
                    listStatusType: Schema.String.annotate({
                      jsonSchemaExamples: ['EXEC_STARTED'],
                    }),
                    listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
                    listClientOrderId: Schema.String.annotate({
                      jsonSchemaExamples: ['RumwQpBaDctlUu5jyG5rs0'],
                    }),
                    transactionTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1712291372842] }),
                    symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
                    orders: Schema.Array(
                      Schema.Struct({
                        symbol: Schema.String,
                        orderId: Schema.Union([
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
                          ),
                        clientOrderId: Schema.String,
                      }).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              symbol: 'LTCBTC',
                              orderId: 6,
                              clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 7,
                              clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 8,
                              clientOrderId: 'r4JMv9cwAYYUwwBZfbussx',
                            },
                          ],
                        ],
                      }),
                    ),
                    orderReports: Schema.Array(
                      Schema.Struct({
                        symbol: Schema.String,
                        orderId: Schema.Union([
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
                          ),
                        orderListId: Schema.Union([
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
                          ),
                        clientOrderId: Schema.String,
                        transactTime: Schema.Union([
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
                          ),
                        price: Schema.String,
                        origQty: Schema.String,
                        executedQty: Schema.String,
                        cummulativeQuoteQty: Schema.String,
                        status: Schema.String,
                        timeInForce: Schema.String,
                        type: Schema.String,
                        side: Schema.String,
                        workingTime: Schema.Union([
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
                          ),
                        selfTradePreventionMode: Schema.String,
                      }).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              symbol: 'LTCBTC',
                              orderId: 6,
                              orderListId: 1,
                              clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK',
                              transactTime: 1712291372842,
                              price: '1.000000',
                              origQty: '1.00000000',
                              executedQty: '0.00000000',
                              cummulativeQuoteQty: '0.00000000',
                              status: 'NEW',
                              timeInForce: 'GTC',
                              type: 'LIMIT',
                              side: 'SELL',
                              workingTime: 1712291372842,
                              selfTradePreventionMode: 'NONE',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 7,
                              orderListId: 1,
                              clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4',
                              transactTime: 1712291372842,
                              price: '1.00000000',
                              origQty: '5.00000000',
                              executedQty: '0.00000000',
                              cummulativeQuoteQty: '0.00000000',
                              status: 'PENDING_NEW',
                              timeInForce: 'IOC',
                              type: 'STOP_LOSS_LIMIT',
                              side: 'BUY',
                              stopPrice: '6.00000000',
                              workingTime: -1,
                              selfTradePreventionMode: 'NONE',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 8,
                              orderListId: 1,
                              clientOrderId: 'r4JMv9cwAYYUwwBZfbussx',
                              transactTime: 1712291372842,
                              price: '3.00000000',
                              origQty: '5.00000000',
                              executedQty: '0.00000000',
                              cummulativeQuoteQty: '0.00000000',
                              status: 'PENDING_NEW',
                              timeInForce: 'GTC',
                              type: 'LIMIT_MAKER',
                              side: 'BUY',
                              workingTime: -1,
                              selfTradePreventionMode: 'NONE',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          listClientOrderId: Schema.optionalKey(Schema.String),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          workingType: Schema.Literals(['LIMIT', 'LIMIT_MAKER']),
          workingSide: Schema.Literals(['BUY', 'SELL']),
          workingClientOrderId: Schema.optionalKey(Schema.String),
          workingPrice: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          workingQuantity: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          workingIcebergQty: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          workingTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          workingStrategyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          workingStrategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          pendingSide: Schema.Literals(['BUY', 'SELL']),
          pendingQuantity: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          pendingAboveType: Schema.Literals(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
          pendingAboveClientOrderId: Schema.optionalKey(Schema.String),
          pendingAbovePrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingAboveStopPrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingAboveTrailingDelta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingAboveIcebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingAboveTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          pendingAboveStrategyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingAboveStrategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          pendingBelowType: Schema.optionalKey(
            Schema.Literals(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
          ),
          pendingBelowClientOrderId: Schema.optionalKey(Schema.String),
          pendingBelowPrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingBelowStopPrice: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingBelowTrailingDelta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingBelowIcebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingBelowTimeInForce: Schema.optionalKey(Schema.Literals(['GTC', 'IOC', 'FOK'])),
          pendingBelowStrategyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          pendingBelowStrategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/orderList',
    describeRoute({
      summary: 'Query OCO (USER_DATA)',
      description:
        'Retrieves a specific OCO based on provided optional parameters\n\nWeight(IP): 4',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OCO details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    orderListId: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [27] }),
                    contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
                    listStatusType: Schema.String.annotate({
                      jsonSchemaExamples: ['EXEC_STARTED'],
                    }),
                    listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['EXECUTING'] }),
                    listClientOrderId: Schema.String.annotate({
                      jsonSchemaExamples: ['h2USkA5YQpaXHPIrkd96xE'],
                    }),
                    transactionTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1565245656253] }),
                    symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
                    orders: Schema.Array(
                      Schema.Struct({
                        symbol: Schema.String,
                        orderId: Schema.Union([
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
                          ),
                        clientOrderId: Schema.String,
                      }).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              symbol: 'LTCBTC',
                              orderId: 4,
                              clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 5,
                              clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderListId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          origClientOrderId: Schema.optionalKey(Schema.String),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/orderList',
    describeRoute({
      summary: 'Cancel OCO (TRADE)',
      description:
        'Cancel an entire Order List\n\nCanceling an individual leg will cancel the entire OCO\n\nWeight(IP): 1',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Report on deleted OCO',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OcoOrderSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderListId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          listClientOrderId: Schema.optionalKey(Schema.String),
          newClientOrderId: Schema.optionalKey(Schema.String),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allOrderList',
    describeRoute({
      summary: 'Query all OCO (USER_DATA)',
      description: 'Retrieves all OCO based on provided optional parameters\n\nWeight(IP): 20',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of OCO orders',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      orderListId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [29] }),
                      contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
                      listStatusType: Schema.String.annotate({
                        jsonSchemaExamples: ['EXEC_STARTED'],
                      }),
                      listOrderStatus: Schema.String.annotate({
                        jsonSchemaExamples: ['EXECUTING'],
                      }),
                      listClientOrderId: Schema.String.annotate({
                        jsonSchemaExamples: ['amEEAXryFzFwYF1FeRpUoZ'],
                      }),
                      transactionTime: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1565245913483] }),
                      symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
                      isIsolated: Schema.Boolean,
                      orders: Schema.Array(
                        Schema.Struct({
                          symbol: Schema.String,
                          orderId: Schema.Union([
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
                            ),
                          clientOrderId: Schema.String,
                        }).annotate({
                          jsonSchemaExamples: [
                            [
                              {
                                symbol: 'LTCBTC',
                                orderId: 4,
                                clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB',
                              },
                              {
                                symbol: 'LTCBTC',
                                orderId: 5,
                                clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/openOrderList',
    describeRoute({
      summary: 'Query Open OCO (USER_DATA)',
      description: 'Weight(IP): 6',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of OCO orders',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      orderListId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [31] }),
                      contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
                      listStatusType: Schema.String.annotate({
                        jsonSchemaExamples: ['EXEC_STARTED'],
                      }),
                      listOrderStatus: Schema.String.annotate({
                        jsonSchemaExamples: ['EXECUTING'],
                      }),
                      listClientOrderId: Schema.String.annotate({
                        jsonSchemaExamples: ['wuB13fmulKj3YjdqWEcsnp'],
                      }),
                      transactionTime: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1565246080644] }),
                      symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
                      orders: Schema.Array(
                        Schema.Struct({
                          symbol: Schema.String,
                          orderId: Schema.Union([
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
                            ),
                          clientOrderId: Schema.String,
                        }).annotate({
                          jsonSchemaExamples: [
                            [
                              {
                                symbol: 'LTCBTC',
                                orderId: 4,
                                clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT',
                              },
                              {
                                symbol: 'LTCBTC',
                                orderId: 5,
                                clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2',
                              },
                            ],
                          ],
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/sor/order',
    describeRoute({
      summary: 'New order using SOR (TRADE)',
      description: 'Weight(IP): 6',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'New order details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
                    orderId: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [2] }),
                    orderListId: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [-1] }),
                    clientOrderId: Schema.String.annotate({
                      jsonSchemaExamples: ['sBI1KM6nNtOfj5tccZSKly'],
                    }),
                    transactTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1689149087774] }),
                    price: Schema.String.annotate({ jsonSchemaExamples: ['31000.00000000'] }),
                    origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.50000000'] }),
                    executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.50000000'] }),
                    cummulativeQuoteQty: Schema.String.annotate({
                      jsonSchemaExamples: ['14000.00000000'],
                    }),
                    status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
                    timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
                    type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
                    side: Schema.String.annotate({ jsonSchemaExamples: ['BUY'] }),
                    workingTime: Schema.Union([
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
                      .annotate({ jsonSchemaExamples: [1689149087774] }),
                    fills: Schema.Array(
                      Schema.Struct({
                        matchType: Schema.String.annotate({
                          jsonSchemaExamples: ['ONE_PARTY_TRADE_REPORT'],
                        }),
                        price: Schema.String.annotate({ jsonSchemaExamples: ['28000.00000000'] }),
                        qty: Schema.String.annotate({ jsonSchemaExamples: ['0.50000000'] }),
                        commission: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
                        commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
                        tradeId: Schema.Union([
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
                          .annotate({ jsonSchemaExamples: [-1] }),
                        allocId: Schema.Union([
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
                          .annotate({ jsonSchemaExamples: [0] }),
                      }),
                    ),
                    workingFloor: Schema.String.annotate({ jsonSchemaExamples: ['SOR'] }),
                    selfTradePreventionMode: Schema.String.annotate({
                      jsonSchemaExamples: ['NONE'],
                    }),
                    usedSor: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          price: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          strategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          icebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/sor/order/test',
    describeRoute({
      summary: 'Test new order using SOR (TRADE)',
      description:
        'Test new order creation and signature/recvWindow using smart order routing (SOR).\nCreates and validates a new order but does not send it into the matching engine.\n\nWeight(IP):\n  - Without computeCommissionRates: `1`\n  - With computeCommissionRates: `20`',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Test new order',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          side: Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
          type: Schema.Literals([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
          timeInForce: Schema.optionalKey(
            Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
          ),
          quantity: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          price: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          newClientOrderId: Schema.optionalKey(Schema.String),
          strategyId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          strategyType: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          icebergQty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          newOrderRespType: Schema.optionalKey(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
          selfTradePreventionMode: Schema.optionalKey(
            Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
              jsonSchemaExamples: ['EXPIRE_TAKER'],
            }),
          ),
          computeCommissionRates: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/account',
    describeRoute({
      summary: 'Account Information (USER_DATA)',
      description: 'Get current account information.\n\nWeight(IP): 20',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Account details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/myTrades',
    describeRoute({
      summary: 'Account Trade List (USER_DATA)',
      description:
        "Get trades for a specific account and symbol.\n\nIf `fromId` is set, it will get id >= that `fromId`. Otherwise most recent orders are returned.\n\nThe time between startTime and endTime can't be longer than 24 hours.\nThese are the supported combinations of all parameters:\n\n  symbol\n\n  symbol + orderId\n\n  symbol + startTime\n\n  symbol + endTime\n\n  symbol + fromId\n\n  symbol + startTime + endTime\n\n  symbol+ orderId + fromId\n\nWeight(IP): 20",
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of trades',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MyTradeSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          orderId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fromId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/rateLimit/order',
    describeRoute({
      summary: 'Query Current Order Count Usage (TRADE)',
      description:
        "Displays the user's current order count usage for all intervals.\n\nWeight(IP): 40",
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Order rate limits',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      rateLimitType: Schema.String,
                      interval: Schema.String,
                      intervalNum: Schema.Number.check(Schema.isInt32()),
                      limit: Schema.Number.check(Schema.isInt32()),
                      count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          rateLimitType: 'ORDERS',
                          interval: 'SECOND',
                          intervalNum: 10,
                          limit: 10000,
                          count: 0,
                        },
                        {
                          rateLimitType: 'ORDERS',
                          interval: 'DAY',
                          intervalNum: 1,
                          limit: 20000,
                          count: 0,
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/myPreventedMatches',
    describeRoute({
      summary: 'Query Prevented Matches',
      description:
        'Displays the list of orders that were expired because of STP.\n\nFor additional information on what a Prevented match is, as well as Self Trade Prevention (STP), please refer to our STP FAQ page.\n\nThese are the combinations supported:\n\n* symbol + preventedMatchId\n* symbol + orderId\n* symbol + orderId + fromPreventedMatchId (limit will default to 500)\n* symbol + orderId + fromPreventedMatchId + limit\n\nWeight(IP):\n\nCase \t                          Weight\nIf symbol is invalid: \t        2\nQuerying by preventedMatchId: \t2\nQuerying by orderId: \t          20',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Order list that were expired due to STP',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
                      preventedMatchId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1] }),
                      takerOrderId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [5] }),
                      makerOrderId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [3] }),
                      tradeGroupId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1] }),
                      selfTradePreventionMode: Schema.String.annotate({
                        jsonSchemaExamples: ['EXPIRE_MAKER'],
                      }),
                      price: Schema.String.annotate({ jsonSchemaExamples: ['1.100000'] }),
                      makerPreventedQuantity: Schema.String.annotate({
                        jsonSchemaExamples: ['1.300000'],
                      }),
                      transactTime: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1669101687094] }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          preventedMatchId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          orderId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fromPreventedMatchId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/myAllocations',
    describeRoute({
      summary: 'Query Allocations (USER_DATA)',
      description:
        "Retrieves allocations resulting from SOR order placement.\n\nWeight: 20\n\nSupported parameter combinations:\nParameters \t                          Response\nsymbol \t                              allocations from oldest to newest\nsymbol + startTime \t                  oldest allocations since startTime\nsymbol + endTime \t                    newest allocations until endTime\nsymbol + startTime + endTime \t        allocations within the time range\nsymbol + fromAllocationId \t          allocations by allocation ID\nsymbol + orderId \t                    allocations related to an order starting with oldest\nsymbol + orderId + fromAllocationId \tallocations related to an order by allocation ID\n\nNote: The time between startTime and endTime can't be longer than 24 hours.",
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Allocations resulting from SOR order placement',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
                      allocationId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [0] }),
                      allocationType: Schema.String.annotate({ jsonSchemaExamples: ['SOR'] }),
                      orderId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1] }),
                      orderListId: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [-1] }),
                      price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
                      qty: Schema.String.annotate({ jsonSchemaExamples: ['5.00000000'] }),
                      quoteQty: Schema.String.annotate({ jsonSchemaExamples: ['5.00000000'] }),
                      commission: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
                      commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
                      time: Schema.Union([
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
                        .annotate({ jsonSchemaExamples: [1687506878118] }),
                      isBuyer: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      isMaker: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      isAllocator: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fromAllocationId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          orderId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          recvWindow: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [5000] }),
          ),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/account/commission',
    describeRoute({
      summary: 'Query Commission Rates (USER_DATA)',
      description: 'Get current account commission rates.\n\nWeight: 20',
      tags: ['Trade'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Current account commission rates.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
                    standardCommission: Schema.Struct({
                      maker: Schema.String.annotate({ jsonSchemaExamples: ['0.00000010'] }),
                      taker: Schema.String.annotate({ jsonSchemaExamples: ['0.00000020'] }),
                      buyer: Schema.String.annotate({ jsonSchemaExamples: ['0.00000030'] }),
                      seller: Schema.String.annotate({ jsonSchemaExamples: ['0.00000040'] }),
                    }).annotate({
                      description: 'Standard commission rates on trades from the order.',
                    }),
                    taxCommission: Schema.Struct({
                      maker: Schema.String.annotate({ jsonSchemaExamples: ['0.00000112'] }),
                      taker: Schema.String.annotate({ jsonSchemaExamples: ['0.00000114'] }),
                      buyer: Schema.String.annotate({ jsonSchemaExamples: ['0.00000118'] }),
                      seller: Schema.String.annotate({ jsonSchemaExamples: ['0.00000116'] }),
                    }).annotate({ description: 'Tax commission rates for trades from the order.' }),
                    discount: Schema.Struct({
                      enabledForAccount: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      enabledForSymbol: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      discountAsset: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
                      ),
                      discount: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Standard commission is reduced by this rate when paying commission in BNB.',
                          jsonSchemaExamples: ['0.25000000'],
                        }),
                      ),
                    }).annotate({ description: 'Discount commission when paying in BNB.' }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
          timestamp: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/userDataStream',
    describeRoute({
      summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 2",
      tags: ['Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listenKey: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/userDataStream',
    describeRoute({
      summary: 'Create a ListenKey (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 2',
      tags: ['Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Listen key',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    listenKey: Schema.String.annotate({
                      jsonSchemaExamples: [
                        'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
                      ],
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/userDataStream',
    describeRoute({
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 2',
      tags: ['Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listenKey: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
