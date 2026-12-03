import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
                z.object({
                  serverTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1499827319559] }),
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
                z.object({
                  timezone: z.string().meta({ examples: ['UTC'] }),
                  serverTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1592882214236] }),
                  rateLimits: z.array(
                    z.object({
                      rateLimitType: z.string().meta({ examples: ['REQUEST_WEIGHT'] }),
                      interval: z.string().meta({ examples: ['MINUTE'] }),
                      intervalNum: z.int32().meta({ examples: [1] }),
                      limit: z.int32().meta({ examples: [1200] }),
                    }),
                  ),
                  exchangeFilters: z.array(z.object({})),
                  symbols: z.array(
                    z.object({
                      symbol: z.string().meta({ examples: ['ETHBTC'] }),
                      status: z.string().meta({ examples: ['TRADING'] }),
                      baseAsset: z.string().meta({ examples: ['ETH'] }),
                      baseAssetPrecision: z.int32().meta({ examples: [8] }),
                      quoteAsset: z.string().meta({ examples: ['BTC'] }),
                      quoteAssetPrecision: z.int32().meta({ examples: [8] }),
                      baseCommissionPrecision: z.int32().meta({ examples: [8] }),
                      quoteCommissionPrecision: z.int32().meta({ examples: [8] }),
                      orderTypes: z.array(z.string().meta({ examples: ['LIMIT'] })),
                      icebergAllowed: z.boolean().meta({ examples: [true] }),
                      ocoAllowed: z.boolean().meta({ examples: [true] }),
                      otoAllowed: z.boolean().meta({ examples: [false] }),
                      quoteOrderQtyMarketAllowed: z.boolean().meta({ examples: [true] }),
                      allowTrailingStop: z.boolean().meta({ examples: [false] }),
                      cancelReplaceAllowed: z.boolean().meta({ examples: [true] }),
                      isSpotTradingAllowed: z.boolean().meta({ examples: [true] }),
                      isMarginTradingAllowed: z.boolean().meta({ examples: [true] }),
                      filters: z.array(
                        z.object({
                          filterType: z.string().meta({ examples: ['PRICE_FILTER'] }),
                          minPrice: z.string().meta({ examples: ['0.00000100'] }),
                          maxPrice: z.string().meta({ examples: ['100000.00000000'] }),
                          tickSize: z.string().meta({ examples: ['0.00000100'] }),
                        }),
                      ),
                      permissions: z.array(z.string().meta({ examples: ['SPOT'] })),
                      permissionSets: z.array(
                        z.array(z.string().meta({ examples: [['SPOT', 'MARGIN']] })),
                      ),
                      defaultSelfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
                      allowedSelfTradePreventionModes: z.array(
                        z.string().meta({ examples: ['NONE'] }),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        permissions: z
          .string()
          .meta({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] })
          .exactOptional(),
      }),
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
                z.object({
                  lastUpdateId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64()),
                  bids: z.array(z.array(z.string())),
                  asks: z.array(z.array(z.string())),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(5000),
          )
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(TradeSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(TradeSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(AggTradeSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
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
                z.array(
                  z
                    .array(
                      z.xor([
                        z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        z.string(),
                      ]),
                    )
                    .meta({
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        interval: z
          .enum([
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
          ])
          .meta({ examples: ['"1m"'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeZone: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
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
                z.array(
                  z
                    .array(
                      z.xor([
                        z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        z.string(),
                      ]),
                    )
                    .meta({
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        interval: z
          .enum([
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
          ])
          .meta({ examples: ['"1m"'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeZone: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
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
                z.object({
                  mins: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Average price interval (in minutes)', examples: [5] }),
                  price: z
                    .string()
                    .meta({ description: 'Average price', examples: ['9.35751834'] }),
                  closeTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Last trade time', examples: [1694061154503] }),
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
    validator('query', z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) })),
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
            'application/json': { schema: resolver(z.xor([TickerSchema, TickerListSchema])) },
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        type: z
          .enum(['FULL', 'MINI'])
          .meta({ examples: ['FULL'] })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.xor([DayTickerSchema, DayTickerListSchema])) },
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        timeZone: z.string().exactOptional(),
        type: z
          .enum(['FULL', 'MINI'])
          .meta({ examples: ['FULL'] })
          .exactOptional(),
      }),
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
              schema: resolver(z.xor([PriceTickerSchema, PriceTickerListSchema])),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
      }),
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
              schema: resolver(z.xor([BookTickerSchema, BookTickerListSchema])),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
      }),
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
                z.object({
                  symbol: z.string().meta({ examples: ['BNBBTC'] }),
                  priceChange: z.string().meta({ examples: ['-8.00000000'] }),
                  priceChangePercent: z.string().meta({ examples: ['-88.889'] }),
                  weightedAvgPrice: z.string().meta({ examples: ['2.60427807'] }),
                  openPrice: z.string().meta({ examples: ['9.00000000'] }),
                  highPrice: z.string().meta({ examples: ['9.00000000'] }),
                  lowPrice: z.string().meta({ examples: ['1.00000000'] }),
                  lastPrice: z.string().meta({ examples: ['1.00000000'] }),
                  volume: z.string().meta({ examples: ['187.00000000'] }),
                  quoteVolume: z.string().meta({ examples: ['487.00000000'] }),
                  openTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1641859200000] }),
                  closeTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1642031999999] }),
                  firstId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  lastId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [60] }),
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [61] }),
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        windowSize: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        computeCommissionRates: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.xor([OrderResponseAckSchema, OrderResponseResultSchema, OrderResponseFullSchema]),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        cancelRestrictions: z
          .enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'])
          .meta({ examples: ['ONLY_NEW'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.object({
                  cancelResult: z.string().meta({ examples: ['SUCCESS'] }),
                  newOrderResult: z.string().meta({ examples: ['SUCCESS'] }),
                  cancelResponse: z.object({
                    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                    origClientOrderId: z.string().meta({ examples: ['DnLo3vTAQcjha43lAZhZ0y'] }),
                    orderId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [9] }),
                    orderListId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [-1] }),
                    clientOrderId: z.string().meta({ examples: ['osxN3JXAtJvKvCqGeMWMVR'] }),
                    price: z.string().meta({ examples: ['0.01000000'] }),
                    origQty: z.string().meta({ examples: ['0.000100'] }),
                    executedQty: z.string().meta({ examples: ['0.00000000'] }),
                    cummulativeQuoteQty: z.string().meta({ examples: ['0.00000000'] }),
                    status: z.string().meta({ examples: ['CANCELED'] }),
                    timeInForce: z.string().meta({ examples: ['GTC'] }),
                    type: z.string().meta({ examples: ['LIMIT'] }),
                    side: z.string().meta({ examples: ['SELL'] }),
                    selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
                    transactTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1507725176595] })
                      .exactOptional(),
                  }),
                  newOrderResponse: z.object({
                    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                    orderId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [10] }),
                    orderListId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [-1] }),
                    clientOrderId: z.string().meta({ examples: ['wOceeeOzNORyLiQfw7jd8S'] }),
                    transactTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1652928801803] }),
                    price: z.string().meta({ examples: ['0.02000000'] }),
                    origQty: z.string().meta({ examples: ['0.040000'] }),
                    executedQty: z.string().meta({ examples: ['0.00000000'] }),
                    cummulativeQuoteQty: z.string().meta({ examples: ['0.00000000'] }),
                    status: z.string().meta({ examples: ['NEW'] }),
                    timeInForce: z.string().meta({ examples: ['GTC'] }),
                    type: z.string().meta({ examples: ['LIMIT'] }),
                    side: z.string().meta({ examples: ['BUY'] }),
                    workingTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1669277163808] }),
                    fills: z.array(z.string()).max(0),
                    selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        cancelReplaceMode: z.string().meta({ examples: ['STOP_ON_FAILURE'] }),
        cancelRestrictions: z
          .enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'])
          .meta({ examples: ['ONLY_NEW'] })
          .exactOptional(),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        cancelNewClientOrderId: z.string().exactOptional(),
        cancelOrigClientOrderId: z.string().exactOptional(),
        cancelOrderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
          content: { 'application/json': { schema: resolver(z.array(OrderDetailsSchema)) } },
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
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
              schema: resolver(z.array(z.union([OrderSchema, OcoOrderSchema]))),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
          content: { 'application/json': { schema: resolver(z.array(OrderDetailsSchema)) } },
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.object({
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  contingencyType: z.string().meta({ examples: ['OCO'] }),
                  listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                  listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                  listClientOrderId: z.string().meta({ examples: ['lH1YDkuQKWiXVXHPSKYEIp'] }),
                  transactionTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1710485608839] }),
                  symbol: z.string().meta({ examples: ['LTCBTC'] }),
                  orders: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                      })
                      .meta({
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
                  orderReports: z
                    .array(
                      z.object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        orderListId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                        transactTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        price: z.string(),
                        origQty: z.string(),
                        executedQty: z.string(),
                        cummulativeQuoteQty: z.string(),
                        status: z.string(),
                        timeInForce: z.string(),
                        type: z.string(),
                        side: z.string(),
                        stopPrice: z.string(),
                        workingTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        selfTradePreventionMode: z.string(),
                      }),
                    )
                    .meta({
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        aboveType: z.string(),
        aboveClientOrderId: z.string().exactOptional(),
        aboveIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        abovePrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveTimeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        aboveStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        belowType: z.string(),
        belowClientOrderId: z.string().exactOptional(),
        belowIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowTimeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        belowStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.object({
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  contingencyType: z.string().meta({ examples: ['OTO'] }),
                  listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                  listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                  listClientOrderId: z.string().meta({ examples: ['yl2ERtcar1o25zcWtqVBTC'] }),
                  transactionTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1712289389158] }),
                  symbol: z.string().meta({ examples: ['LTCBTC'] }),
                  orders: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                      })
                      .meta({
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
                  orderReports: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        orderListId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                        transactTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        price: z.string(),
                        origQty: z.string(),
                        executedQty: z.string(),
                        cummulativeQuoteQty: z.string(),
                        status: z.string(),
                        timeInForce: z.string(),
                        type: z.string(),
                        side: z.string(),
                        workingTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        selfTradePreventionMode: z.string(),
                      })
                      .meta({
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingIcebergQty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        workingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        workingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingType: z.enum([
          'LIMIT',
          'MARKET',
          'STOP_LOSS',
          'STOP_LOSS_LIMIT',
          'TAKE_PROFIT',
          'TAKE_PROFIT_LIMIT',
          'LIMIT_MAKER',
        ]),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingClientOrderId: z.string().exactOptional(),
        pendingPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        pendingIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.object({
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  contingencyType: z.string().meta({ examples: ['OTOCO'] }),
                  listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                  listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                  listClientOrderId: z.string().meta({ examples: ['RumwQpBaDctlUu5jyG5rs0'] }),
                  transactionTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1712291372842] }),
                  symbol: z.string().meta({ examples: ['LTCBTC'] }),
                  orders: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                      })
                      .meta({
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
                  orderReports: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        orderListId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                        transactTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        price: z.string(),
                        origQty: z.string(),
                        executedQty: z.string(),
                        cummulativeQuoteQty: z.string(),
                        status: z.string(),
                        timeInForce: z.string(),
                        type: z.string(),
                        side: z.string(),
                        workingTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        selfTradePreventionMode: z.string(),
                      })
                      .meta({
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingIcebergQty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        workingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        workingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        pendingAboveType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: z.string().exactOptional(),
        pendingAbovePrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingAboveStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingBelowType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']).exactOptional(),
        pendingBelowClientOrderId: z.string().exactOptional(),
        pendingBelowPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingBelowStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.object({
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [27] }),
                  contingencyType: z.string().meta({ examples: ['OCO'] }),
                  listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                  listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                  listClientOrderId: z.string().meta({ examples: ['h2USkA5YQpaXHPIrkd96xE'] }),
                  transactionTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1565245656253] }),
                  symbol: z.string().meta({ examples: ['LTCBTC'] }),
                  orders: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                      })
                      .meta({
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
      z.object({
        orderListId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderListId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.array(
                  z.object({
                    orderListId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [29] }),
                    contingencyType: z.string().meta({ examples: ['OCO'] }),
                    listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                    listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                    listClientOrderId: z.string().meta({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] }),
                    transactionTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1565245913483] }),
                    symbol: z.string().meta({ examples: ['LTCBTC'] }),
                    isIsolated: z.boolean(),
                    orders: z.array(
                      z
                        .object({
                          symbol: z.string(),
                          orderId: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64()),
                          clientOrderId: z.string(),
                        })
                        .meta({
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
      z.object({
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.array(
                  z.object({
                    orderListId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [31] }),
                    contingencyType: z.string().meta({ examples: ['OCO'] }),
                    listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                    listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                    listClientOrderId: z.string().meta({ examples: ['wuB13fmulKj3YjdqWEcsnp'] }),
                    transactionTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1565246080644] }),
                    symbol: z.string().meta({ examples: ['LTCBTC'] }),
                    orders: z.array(
                      z
                        .object({
                          symbol: z.string(),
                          orderId: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64()),
                          clientOrderId: z.string(),
                        })
                        .meta({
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.object({
                  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                  orderId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [2] }),
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [-1] }),
                  clientOrderId: z.string().meta({ examples: ['sBI1KM6nNtOfj5tccZSKly'] }),
                  transactTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1689149087774] }),
                  price: z.string().meta({ examples: ['31000.00000000'] }),
                  origQty: z.string().meta({ examples: ['0.50000000'] }),
                  executedQty: z.string().meta({ examples: ['0.50000000'] }),
                  cummulativeQuoteQty: z.string().meta({ examples: ['14000.00000000'] }),
                  status: z.string().meta({ examples: ['FILLED'] }),
                  timeInForce: z.string().meta({ examples: ['GTC'] }),
                  type: z.string().meta({ examples: ['LIMIT'] }),
                  side: z.string().meta({ examples: ['BUY'] }),
                  workingTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1689149087774] }),
                  fills: z.array(
                    z.object({
                      matchType: z.string().meta({ examples: ['ONE_PARTY_TRADE_REPORT'] }),
                      price: z.string().meta({ examples: ['28000.00000000'] }),
                      qty: z.string().meta({ examples: ['0.50000000'] }),
                      commission: z.string().meta({ examples: ['0.00000000'] }),
                      commissionAsset: z.string().meta({ examples: ['BTC'] }),
                      tradeId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [-1] }),
                      allocId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [0] }),
                    }),
                  ),
                  workingFloor: z.string().meta({ examples: ['SOR'] }),
                  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
                  usedSor: z.boolean().meta({ examples: [true] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        computeCommissionRates: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
          content: { 'application/json': { schema: resolver(z.array(MyTradeSchema)) } },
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z
                  .array(
                    z.object({
                      rateLimitType: z.string(),
                      interval: z.string(),
                      intervalNum: z.int32(),
                      limit: z.int32(),
                      count: z.int32().exactOptional(),
                    }),
                  )
                  .meta({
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
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.array(
                  z.object({
                    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                    preventedMatchId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    takerOrderId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [5] }),
                    makerOrderId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [3] }),
                    tradeGroupId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    selfTradePreventionMode: z.string().meta({ examples: ['EXPIRE_MAKER'] }),
                    price: z.string().meta({ examples: ['1.100000'] }),
                    makerPreventedQuantity: z.string().meta({ examples: ['1.300000'] }),
                    transactTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1669101687094] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        preventedMatchId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromPreventedMatchId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.array(
                  z.object({
                    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                    allocationId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [0] }),
                    allocationType: z.string().meta({ examples: ['SOR'] }),
                    orderId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    orderListId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [-1] }),
                    price: z.string().meta({ examples: ['1.00000000'] }),
                    qty: z.string().meta({ examples: ['5.00000000'] }),
                    quoteQty: z.string().meta({ examples: ['5.00000000'] }),
                    commission: z.string().meta({ examples: ['0.00000000'] }),
                    commissionAsset: z.string().meta({ examples: ['BTC'] }),
                    time: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1687506878118] }),
                    isBuyer: z.boolean().meta({ examples: [true] }),
                    isMaker: z.boolean().meta({ examples: [false] }),
                    isAllocator: z.boolean().meta({ examples: [false] }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromAllocationId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
                z.object({
                  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                  standardCommission: z
                    .object({
                      maker: z.string().meta({ examples: ['0.00000010'] }),
                      taker: z.string().meta({ examples: ['0.00000020'] }),
                      buyer: z.string().meta({ examples: ['0.00000030'] }),
                      seller: z.string().meta({ examples: ['0.00000040'] }),
                    })
                    .meta({ description: 'Standard commission rates on trades from the order.' }),
                  taxCommission: z
                    .object({
                      maker: z.string().meta({ examples: ['0.00000112'] }),
                      taker: z.string().meta({ examples: ['0.00000114'] }),
                      buyer: z.string().meta({ examples: ['0.00000118'] }),
                      seller: z.string().meta({ examples: ['0.00000116'] }),
                    })
                    .meta({ description: 'Tax commission rates for trades from the order.' }),
                  discount: z
                    .object({
                      enabledForAccount: z
                        .boolean()
                        .meta({ examples: [true] })
                        .exactOptional(),
                      enabledForSymbol: z
                        .boolean()
                        .meta({ examples: [true] })
                        .exactOptional(),
                      discountAsset: z
                        .string()
                        .meta({ examples: ['BNB'] })
                        .exactOptional(),
                      discount: z
                        .string()
                        .meta({
                          description:
                            'Standard commission is reduced by this rate when paying commission in BNB.',
                          examples: ['0.25000000'],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Discount commission when paying in BNB.' }),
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
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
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
                z.object({
                  listenKey: z
                    .string()
                    .meta({
                      examples: [
                        'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
                      ],
                    }),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
