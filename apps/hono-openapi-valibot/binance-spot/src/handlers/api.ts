import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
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
                v.object({
                  serverTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1499827319559] }),
                  ),
                }),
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
                v.object({
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['UTC'] })),
                  serverTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1592882214236] }),
                  ),
                  rateLimits: v.array(
                    v.object({
                      rateLimitType: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['REQUEST_WEIGHT'] }),
                      ),
                      interval: v.pipe(v.string(), v.metadata({ examples: ['MINUTE'] })),
                      intervalNum: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.metadata({ examples: [1] }),
                      ),
                      limit: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.metadata({ examples: [1200] }),
                      ),
                    }),
                  ),
                  exchangeFilters: v.array(v.object({})),
                  symbols: v.array(
                    v.object({
                      symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHBTC'] })),
                      status: v.pipe(v.string(), v.metadata({ examples: ['TRADING'] })),
                      baseAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
                      baseAssetPrecision: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.metadata({ examples: [8] }),
                      ),
                      quoteAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
                      quoteAssetPrecision: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.metadata({ examples: [8] }),
                      ),
                      baseCommissionPrecision: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.metadata({ examples: [8] }),
                      ),
                      quoteCommissionPrecision: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.metadata({ examples: [8] }),
                      ),
                      orderTypes: v.array(v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] }))),
                      icebergAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      ocoAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      otoAllowed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      quoteOrderQtyMarketAllowed: v.pipe(
                        v.boolean(),
                        v.metadata({ examples: [true] }),
                      ),
                      allowTrailingStop: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      cancelReplaceAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      isSpotTradingAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      isMarginTradingAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      filters: v.array(
                        v.object({
                          filterType: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['PRICE_FILTER'] }),
                          ),
                          minPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00000100'] })),
                          maxPrice: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['100000.00000000'] }),
                          ),
                          tickSize: v.pipe(v.string(), v.metadata({ examples: ['0.00000100'] })),
                        }),
                      ),
                      permissions: v.array(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
                      permissionSets: v.array(
                        v.array(v.pipe(v.string(), v.metadata({ examples: [['SPOT', 'MARGIN']] }))),
                      ),
                      defaultSelfTradePreventionMode: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['NONE'] }),
                      ),
                      allowedSelfTradePreventionModes: v.array(
                        v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
                      ),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          permissions: v.pipe(
            v.string(),
            v.metadata({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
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
                v.object({
                  lastUpdateId: v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  bids: v.array(v.array(v.string())),
                  asks: v.array(v.array(v.string())),
                }),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(5000),
            ),
            '100',
          ),
          v.metadata({ examples: [100], default: 100 }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(TradeSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(TradeSchema)) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        fromId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(AggTradeSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        fromId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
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
                v.array(
                  v.pipe(
                    v.array(
                      v.union([
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.string(),
                      ]),
                    ),
                    v.metadata({
                      examples: [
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        interval: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['"1m"'] }),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        timeZone: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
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
                v.array(
                  v.pipe(
                    v.array(
                      v.union([
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.string(),
                      ]),
                    ),
                    v.metadata({
                      examples: [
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        interval: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['"1m"'] }),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        timeZone: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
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
                v.object({
                  mins: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Average price interval (in minutes)'),
                    v.metadata({ examples: [5] }),
                  ),
                  price: v.pipe(
                    v.string(),
                    v.description('Average price'),
                    v.metadata({ examples: ['9.35751834'] }),
                  ),
                  closeTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Last trade time'),
                    v.metadata({ examples: [1694061154503] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })) }),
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
            'application/json': { schema: resolver(v.union([TickerSchema, TickerListSchema])) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          type: v.pipe(v.picklist(['FULL', 'MINI']), v.metadata({ examples: ['FULL'] })),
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
              schema: resolver(v.union([DayTickerSchema, DayTickerListSchema])),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          timeZone: v.string(),
          type: v.pipe(v.picklist(['FULL', 'MINI']), v.metadata({ examples: ['FULL'] })),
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
              schema: resolver(v.union([PriceTickerSchema, PriceTickerListSchema])),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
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
              schema: resolver(v.union([BookTickerSchema, BookTickerListSchema])),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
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
                v.object({
                  symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
                  priceChange: v.pipe(v.string(), v.metadata({ examples: ['-8.00000000'] })),
                  priceChangePercent: v.pipe(v.string(), v.metadata({ examples: ['-88.889'] })),
                  weightedAvgPrice: v.pipe(v.string(), v.metadata({ examples: ['2.60427807'] })),
                  openPrice: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
                  highPrice: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
                  lowPrice: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
                  lastPrice: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
                  volume: v.pipe(v.string(), v.metadata({ examples: ['187.00000000'] })),
                  quoteVolume: v.pipe(v.string(), v.metadata({ examples: ['487.00000000'] })),
                  openTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1641859200000] }),
                  ),
                  closeTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1642031999999] }),
                  ),
                  firstId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [0] }),
                  ),
                  lastId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [60] }),
                  ),
                  count: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [61] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
          symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          windowSize: v.string(),
          type: v.string(),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        quoteOrderQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [219] }),
          ),
        ),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        stopPrice: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [221.01] }),
          ),
        ),
        trailingDelta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        icebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        computeCommissionRates: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(OrderDetailsSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        origClientOrderId: v.optional(v.string()),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.union([
                  OrderResponseAckSchema,
                  OrderResponseResultSchema,
                  OrderResponseFullSchema,
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        quoteOrderQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [219] }),
          ),
        ),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        stopPrice: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [221.01] }),
          ),
        ),
        trailingDelta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        icebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(OrderSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        origClientOrderId: v.optional(v.string()),
        newClientOrderId: v.optional(v.string()),
        cancelRestrictions: v.optional(
          v.pipe(
            v.picklist(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']),
            v.metadata({ examples: ['ONLY_NEW'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.object({
                  cancelResult: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
                  newOrderResult: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
                  cancelResponse: v.object({
                    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
                    origClientOrderId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['DnLo3vTAQcjha43lAZhZ0y'] }),
                    ),
                    orderId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [9] }),
                    ),
                    orderListId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [-1] }),
                    ),
                    clientOrderId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['osxN3JXAtJvKvCqGeMWMVR'] }),
                    ),
                    price: v.pipe(v.string(), v.metadata({ examples: ['0.01000000'] })),
                    origQty: v.pipe(v.string(), v.metadata({ examples: ['0.000100'] })),
                    executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
                    cummulativeQuoteQty: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['0.00000000'] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['CANCELED'] })),
                    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
                    type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
                    side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
                    selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
                    transactTime: v.optional(
                      v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.metadata({ examples: [1507725176595] }),
                      ),
                    ),
                  }),
                  newOrderResponse: v.object({
                    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
                    orderId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [10] }),
                    ),
                    orderListId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [-1] }),
                    ),
                    clientOrderId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['wOceeeOzNORyLiQfw7jd8S'] }),
                    ),
                    transactTime: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1652928801803] }),
                    ),
                    price: v.pipe(v.string(), v.metadata({ examples: ['0.02000000'] })),
                    origQty: v.pipe(v.string(), v.metadata({ examples: ['0.040000'] })),
                    executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
                    cummulativeQuoteQty: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['0.00000000'] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['NEW'] })),
                    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
                    type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
                    side: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
                    workingTime: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1669277163808] }),
                    ),
                    fills: v.pipe(v.array(v.string()), v.maxLength(0)),
                    selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        cancelReplaceMode: v.pipe(v.string(), v.metadata({ examples: ['STOP_ON_FAILURE'] })),
        cancelRestrictions: v.optional(
          v.pipe(
            v.picklist(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']),
            v.metadata({ examples: ['ONLY_NEW'] }),
          ),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        quoteOrderQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [219] }),
          ),
        ),
        cancelNewClientOrderId: v.optional(v.string()),
        cancelOrigClientOrderId: v.optional(v.string()),
        cancelOrderId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        stopPrice: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [221.01] }),
          ),
        ),
        trailingDelta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        icebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(OrderDetailsSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
              schema: resolver(v.array(v.union([OrderSchema, OcoOrderSchema]))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(OrderDetailsSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.object({
                  orderListId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
                  listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
                  listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
                  listClientOrderId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['lH1YDkuQKWiXVXHPSKYEIp'] }),
                  ),
                  transactionTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1710485608839] }),
                  ),
                  symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
                  orders: v.array(
                    v.pipe(
                      v.object({
                        symbol: v.string(),
                        orderId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        clientOrderId: v.string(),
                      }),
                      v.metadata({
                        examples: [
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
                  ),
                  orderReports: v.pipe(
                    v.array(
                      v.object({
                        symbol: v.string(),
                        orderId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        orderListId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        clientOrderId: v.string(),
                        transactTime: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        price: v.string(),
                        origQty: v.string(),
                        executedQty: v.string(),
                        cummulativeQuoteQty: v.string(),
                        status: v.string(),
                        timeInForce: v.string(),
                        type: v.string(),
                        side: v.string(),
                        stopPrice: v.string(),
                        workingTime: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        selfTradePreventionMode: v.string(),
                      }),
                    ),
                    v.metadata({
                      examples: [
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
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        listClientOrderId: v.optional(v.string()),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
        aboveType: v.string(),
        aboveClientOrderId: v.optional(v.string()),
        aboveIcebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        abovePrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        aboveStopPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        aboveTrailingDelta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        aboveTimeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        aboveStrategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        aboveStrategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        belowType: v.string(),
        belowClientOrderId: v.optional(v.string()),
        belowIcebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        belowPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        belowStopPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        belowTrailingDelta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        belowTimeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        belowStrategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        belowStrategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.object({
                  orderListId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [0] }),
                  ),
                  contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTO'] })),
                  listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
                  listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
                  listClientOrderId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['yl2ERtcar1o25zcWtqVBTC'] }),
                  ),
                  transactionTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1712289389158] }),
                  ),
                  symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
                  orders: v.array(
                    v.pipe(
                      v.object({
                        symbol: v.string(),
                        orderId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        clientOrderId: v.string(),
                      }),
                      v.metadata({
                        examples: [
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
                  ),
                  orderReports: v.array(
                    v.pipe(
                      v.object({
                        symbol: v.string(),
                        orderId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        orderListId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        clientOrderId: v.string(),
                        transactTime: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        price: v.string(),
                        origQty: v.string(),
                        executedQty: v.string(),
                        cummulativeQuoteQty: v.string(),
                        status: v.string(),
                        timeInForce: v.string(),
                        type: v.string(),
                        side: v.string(),
                        workingTime: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        selfTradePreventionMode: v.string(),
                      }),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        listClientOrderId: v.optional(v.string()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
        workingSide: v.picklist(['BUY', 'SELL']),
        workingClientOrderId: v.optional(v.string()),
        workingPrice: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        workingQuantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        workingIcebergQty: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        workingStrategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        workingStrategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        pendingType: v.picklist([
          'LIMIT',
          'MARKET',
          'STOP_LOSS',
          'STOP_LOSS_LIMIT',
          'TAKE_PROFIT',
          'TAKE_PROFIT_LIMIT',
          'LIMIT_MAKER',
        ]),
        pendingSide: v.picklist(['BUY', 'SELL']),
        pendingClientOrderId: v.optional(v.string()),
        pendingPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingStopPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingTrailingDelta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingQuantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        pendingIcebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        pendingStrategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingStrategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.object({
                  orderListId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTOCO'] })),
                  listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
                  listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
                  listClientOrderId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['RumwQpBaDctlUu5jyG5rs0'] }),
                  ),
                  transactionTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1712291372842] }),
                  ),
                  symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
                  orders: v.array(
                    v.pipe(
                      v.object({
                        symbol: v.string(),
                        orderId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        clientOrderId: v.string(),
                      }),
                      v.metadata({
                        examples: [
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
                  ),
                  orderReports: v.array(
                    v.pipe(
                      v.object({
                        symbol: v.string(),
                        orderId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        orderListId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        clientOrderId: v.string(),
                        transactTime: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        price: v.string(),
                        origQty: v.string(),
                        executedQty: v.string(),
                        cummulativeQuoteQty: v.string(),
                        status: v.string(),
                        timeInForce: v.string(),
                        type: v.string(),
                        side: v.string(),
                        workingTime: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        selfTradePreventionMode: v.string(),
                      }),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        listClientOrderId: v.optional(v.string()),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
        workingSide: v.picklist(['BUY', 'SELL']),
        workingClientOrderId: v.optional(v.string()),
        workingPrice: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        workingQuantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        workingIcebergQty: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        workingStrategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        workingStrategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        pendingSide: v.picklist(['BUY', 'SELL']),
        pendingQuantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        pendingAboveType: v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: v.optional(v.string()),
        pendingAbovePrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingAboveStopPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingAboveTrailingDelta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingAboveIcebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingAboveTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        pendingAboveStrategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingAboveStrategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        pendingBelowType: v.optional(v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])),
        pendingBelowClientOrderId: v.optional(v.string()),
        pendingBelowPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingBelowStopPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingBelowTrailingDelta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingBelowIcebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingBelowTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
        pendingBelowStrategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        pendingBelowStrategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.object({
                  orderListId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [27] }),
                  ),
                  contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
                  listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
                  listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
                  listClientOrderId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['h2USkA5YQpaXHPIrkd96xE'] }),
                  ),
                  transactionTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1565245656253] }),
                  ),
                  symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
                  orders: v.array(
                    v.pipe(
                      v.object({
                        symbol: v.string(),
                        orderId: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        clientOrderId: v.string(),
                      }),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        orderListId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        origClientOrderId: v.optional(v.string()),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(OcoOrderSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderListId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        listClientOrderId: v.optional(v.string()),
        newClientOrderId: v.optional(v.string()),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.array(
                  v.object({
                    orderListId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [29] }),
                    ),
                    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
                    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
                    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
                    listClientOrderId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] }),
                    ),
                    transactionTime: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1565245913483] }),
                    ),
                    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
                    isIsolated: v.boolean(),
                    orders: v.array(
                      v.pipe(
                        v.object({
                          symbol: v.string(),
                          orderId: v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          clientOrderId: v.string(),
                        }),
                        v.metadata({
                          examples: [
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
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        fromId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.array(
                  v.object({
                    orderListId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [31] }),
                    ),
                    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
                    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
                    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
                    listClientOrderId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['wuB13fmulKj3YjdqWEcsnp'] }),
                    ),
                    transactionTime: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1565246080644] }),
                    ),
                    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
                    orders: v.array(
                      v.pipe(
                        v.object({
                          symbol: v.string(),
                          orderId: v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          clientOrderId: v.string(),
                        }),
                        v.metadata({
                          examples: [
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
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.object({
                  symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
                  orderId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [2] }),
                  ),
                  orderListId: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [-1] }),
                  ),
                  clientOrderId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['sBI1KM6nNtOfj5tccZSKly'] }),
                  ),
                  transactTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1689149087774] }),
                  ),
                  price: v.pipe(v.string(), v.metadata({ examples: ['31000.00000000'] })),
                  origQty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
                  executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
                  cummulativeQuoteQty: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['14000.00000000'] }),
                  ),
                  status: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
                  timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
                  side: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
                  workingTime: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.metadata({ examples: [1689149087774] }),
                  ),
                  fills: v.array(
                    v.object({
                      matchType: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['ONE_PARTY_TRADE_REPORT'] }),
                      ),
                      price: v.pipe(v.string(), v.metadata({ examples: ['28000.00000000'] })),
                      qty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
                      commission: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
                      commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
                      tradeId: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.metadata({ examples: [-1] }),
                      ),
                      allocId: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                  workingFloor: v.pipe(v.string(), v.metadata({ examples: ['SOR'] })),
                  selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
                  usedSor: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
        price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        icebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
        type: v.pipe(
          v.picklist([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ]),
          v.metadata({ examples: ['LIMIT'] }),
        ),
        timeInForce: v.optional(
          v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
        ),
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
        price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        newClientOrderId: v.optional(v.string()),
        strategyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        strategyType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        icebergQty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
        selfTradePreventionMode: v.optional(
          v.pipe(
            v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
            v.metadata({ examples: ['EXPIRE_TAKER'] }),
          ),
        ),
        computeCommissionRates: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(AccountSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(MyTradeSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        orderId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fromId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.pipe(
                  v.array(
                    v.object({
                      rateLimitType: v.string(),
                      interval: v.string(),
                      intervalNum: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      limit: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      count: v.optional(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                      ),
                    }),
                  ),
                  v.metadata({
                    examples: [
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.array(
                  v.object({
                    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
                    preventedMatchId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                    takerOrderId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [5] }),
                    ),
                    makerOrderId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [3] }),
                    ),
                    tradeGroupId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                    selfTradePreventionMode: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['EXPIRE_MAKER'] }),
                    ),
                    price: v.pipe(v.string(), v.metadata({ examples: ['1.100000'] })),
                    makerPreventedQuantity: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1.300000'] }),
                    ),
                    transactTime: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1669101687094] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        preventedMatchId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        orderId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fromPreventedMatchId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.array(
                  v.object({
                    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
                    allocationId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [0] }),
                    ),
                    allocationType: v.pipe(v.string(), v.metadata({ examples: ['SOR'] })),
                    orderId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                    orderListId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [-1] }),
                    ),
                    price: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
                    qty: v.pipe(v.string(), v.metadata({ examples: ['5.00000000'] })),
                    quoteQty: v.pipe(v.string(), v.metadata({ examples: ['5.00000000'] })),
                    commission: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
                    commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
                    time: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [1687506878118] }),
                    ),
                    isBuyer: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    isMaker: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    isAllocator: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fromAllocationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        orderId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        recvWindow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
                v.object({
                  symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
                  standardCommission: v.pipe(
                    v.object({
                      maker: v.pipe(v.string(), v.metadata({ examples: ['0.00000010'] })),
                      taker: v.pipe(v.string(), v.metadata({ examples: ['0.00000020'] })),
                      buyer: v.pipe(v.string(), v.metadata({ examples: ['0.00000030'] })),
                      seller: v.pipe(v.string(), v.metadata({ examples: ['0.00000040'] })),
                    }),
                    v.description('Standard commission rates on trades from the order.'),
                  ),
                  taxCommission: v.pipe(
                    v.object({
                      maker: v.pipe(v.string(), v.metadata({ examples: ['0.00000112'] })),
                      taker: v.pipe(v.string(), v.metadata({ examples: ['0.00000114'] })),
                      buyer: v.pipe(v.string(), v.metadata({ examples: ['0.00000118'] })),
                      seller: v.pipe(v.string(), v.metadata({ examples: ['0.00000116'] })),
                    }),
                    v.description('Tax commission rates for trades from the order.'),
                  ),
                  discount: v.pipe(
                    v.partial(
                      v.object({
                        enabledForAccount: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                        enabledForSymbol: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                        discountAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
                        discount: v.pipe(
                          v.string(),
                          v.description(
                            'Standard commission is reduced by this rate when paying commission in BNB.',
                          ),
                          v.metadata({ examples: ['0.25000000'] }),
                        ),
                      }),
                    ),
                    v.description('Discount commission when paying in BNB.'),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          listenKey: v.pipe(
            v.string(),
            v.metadata({
              examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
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
                v.object({
                  listenKey: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
                      ],
                    }),
                  ),
                }),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          listenKey: v.pipe(
            v.string(),
            v.metadata({
              examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
