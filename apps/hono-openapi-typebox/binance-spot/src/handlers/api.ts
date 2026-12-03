import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
                toStandardSchemaV1(
                  Type.Object({ serverTime: Type.Integer({ examples: [1499827319559] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    timezone: Type.String({ examples: ['UTC'] }),
                    serverTime: Type.Integer({ examples: [1592882214236] }),
                    rateLimits: Type.Array(
                      Type.Object({
                        rateLimitType: Type.String({ examples: ['REQUEST_WEIGHT'] }),
                        interval: Type.String({ examples: ['MINUTE'] }),
                        intervalNum: Type.Integer({ examples: [1] }),
                        limit: Type.Integer({ examples: [1200] }),
                      }),
                    ),
                    exchangeFilters: Type.Array(Type.Object({})),
                    symbols: Type.Array(
                      Type.Object({
                        symbol: Type.String({ examples: ['ETHBTC'] }),
                        status: Type.String({ examples: ['TRADING'] }),
                        baseAsset: Type.String({ examples: ['ETH'] }),
                        baseAssetPrecision: Type.Integer({ examples: [8] }),
                        quoteAsset: Type.String({ examples: ['BTC'] }),
                        quoteAssetPrecision: Type.Integer({ examples: [8] }),
                        baseCommissionPrecision: Type.Integer({ examples: [8] }),
                        quoteCommissionPrecision: Type.Integer({ examples: [8] }),
                        orderTypes: Type.Array(Type.String({ examples: ['LIMIT'] })),
                        icebergAllowed: Type.Boolean({ examples: [true] }),
                        ocoAllowed: Type.Boolean({ examples: [true] }),
                        otoAllowed: Type.Boolean({ examples: [false] }),
                        quoteOrderQtyMarketAllowed: Type.Boolean({ examples: [true] }),
                        allowTrailingStop: Type.Boolean({ examples: [false] }),
                        cancelReplaceAllowed: Type.Boolean({ examples: [true] }),
                        isSpotTradingAllowed: Type.Boolean({ examples: [true] }),
                        isMarginTradingAllowed: Type.Boolean({ examples: [true] }),
                        filters: Type.Array(
                          Type.Object({
                            filterType: Type.String({ examples: ['PRICE_FILTER'] }),
                            minPrice: Type.String({ examples: ['0.00000100'] }),
                            maxPrice: Type.String({ examples: ['100000.00000000'] }),
                            tickSize: Type.String({ examples: ['0.00000100'] }),
                          }),
                        ),
                        permissions: Type.Array(Type.String({ examples: ['SPOT'] })),
                        permissionSets: Type.Array(
                          Type.Array(Type.String({ examples: [['SPOT', 'MARGIN']] })),
                        ),
                        defaultSelfTradePreventionMode: Type.String({ examples: ['NONE'] }),
                        allowedSelfTradePreventionModes: Type.Array(
                          Type.String({ examples: ['NONE'] }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String({ examples: ['BNBUSDT'] })),
          symbols: Type.Optional(Type.String({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          permissions: Type.Optional(
            Type.String({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    lastUpdateId: Type.Integer(),
                    bids: Type.Array(Type.Array(Type.String())),
                    asks: Type.Array(Type.Array(Type.String())),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TradeSchema))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TradeSchema))) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(AggTradeSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          fromId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Array(Type.Union([Type.Integer(), Type.String()]), {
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          interval: Type.Union(
            [
              Type.Literal('1s'),
              Type.Literal('1m'),
              Type.Literal('3m'),
              Type.Literal('5m'),
              Type.Literal('15m'),
              Type.Literal('30m'),
              Type.Literal('1h'),
              Type.Literal('2h'),
              Type.Literal('4h'),
              Type.Literal('6h'),
              Type.Literal('8h'),
              Type.Literal('12h'),
              Type.Literal('1d'),
              Type.Literal('3d'),
              Type.Literal('1w'),
              Type.Literal('1M'),
            ],
            { examples: ['"1m"'] },
          ),
          startTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeZone: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Array(Type.Union([Type.Integer(), Type.String()]), {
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          interval: Type.Union(
            [
              Type.Literal('1s'),
              Type.Literal('1m'),
              Type.Literal('3m'),
              Type.Literal('5m'),
              Type.Literal('15m'),
              Type.Literal('30m'),
              Type.Literal('1h'),
              Type.Literal('2h'),
              Type.Literal('4h'),
              Type.Literal('6h'),
              Type.Literal('8h'),
              Type.Literal('12h'),
              Type.Literal('1d'),
              Type.Literal('3d'),
              Type.Literal('1w'),
              Type.Literal('1M'),
            ],
            { examples: ['"1m"'] },
          ),
          startTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeZone: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    mins: Type.Integer({
                      description: 'Average price interval (in minutes)',
                      examples: [5],
                    }),
                    price: Type.String({ description: 'Average price', examples: ['9.35751834'] }),
                    closeTime: Type.Integer({
                      description: 'Last trade time',
                      examples: [1694061154503],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ symbol: Type.String({ examples: ['BNBUSDT'] }) })),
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
              schema: resolver(toStandardSchemaV1(Type.Union([TickerSchema, TickerListSchema]))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String({ examples: ['BNBUSDT'] })),
          symbols: Type.Optional(Type.String({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          type: Type.Optional(
            Type.Union([Type.Literal('FULL'), Type.Literal('MINI')], { examples: ['FULL'] }),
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
                toStandardSchemaV1(Type.Union([DayTickerSchema, DayTickerListSchema])),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String({ examples: ['BNBUSDT'] })),
          symbols: Type.Optional(Type.String({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          timeZone: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([Type.Literal('FULL'), Type.Literal('MINI')], { examples: ['FULL'] }),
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
                toStandardSchemaV1(Type.Union([PriceTickerSchema, PriceTickerListSchema])),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String({ examples: ['BNBUSDT'] })),
          symbols: Type.Optional(Type.String({ examples: ['["BTCUSDT","BNBBTC"]'] })),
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
                toStandardSchemaV1(Type.Union([BookTickerSchema, BookTickerListSchema])),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String({ examples: ['BNBUSDT'] })),
          symbols: Type.Optional(Type.String({ examples: ['["BTCUSDT","BNBBTC"]'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    symbol: Type.String({ examples: ['BNBBTC'] }),
                    priceChange: Type.String({ examples: ['-8.00000000'] }),
                    priceChangePercent: Type.String({ examples: ['-88.889'] }),
                    weightedAvgPrice: Type.String({ examples: ['2.60427807'] }),
                    openPrice: Type.String({ examples: ['9.00000000'] }),
                    highPrice: Type.String({ examples: ['9.00000000'] }),
                    lowPrice: Type.String({ examples: ['1.00000000'] }),
                    lastPrice: Type.String({ examples: ['1.00000000'] }),
                    volume: Type.String({ examples: ['187.00000000'] }),
                    quoteVolume: Type.String({ examples: ['487.00000000'] }),
                    openTime: Type.Integer({ examples: [1641859200000] }),
                    closeTime: Type.Integer({ examples: [1642031999999] }),
                    firstId: Type.Integer({ examples: [0] }),
                    lastId: Type.Integer({ examples: [60] }),
                    count: Type.Integer({ examples: [61] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String({ examples: ['BNBUSDT'] })),
          symbols: Type.Optional(Type.String({ examples: ['["BTCUSDT","BNBBTC"]'] })),
          windowSize: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          side: Type.Union([Type.Literal('SELL'), Type.Literal('BUY')], { examples: ['SELL'] }),
          type: Type.Union(
            [
              Type.Literal('LIMIT'),
              Type.Literal('MARKET'),
              Type.Literal('STOP_LOSS'),
              Type.Literal('STOP_LOSS_LIMIT'),
              Type.Literal('TAKE_PROFIT'),
              Type.Literal('TAKE_PROFIT_LIMIT'),
              Type.Literal('LIMIT_MAKER'),
            ],
            { examples: ['LIMIT'] },
          ),
          timeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')], {
              examples: ['GTC'],
            }),
          ),
          quantity: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quoteOrderQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          price: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newClientOrderId: Type.Optional(Type.String()),
          strategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          strategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          stopPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          trailingDelta: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          icebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newOrderRespType: Type.Optional(
            Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          computeCommissionRates: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OrderDetailsSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          orderId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          origClientOrderId: Type.Optional(Type.String()),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Union([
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          side: Type.Union([Type.Literal('SELL'), Type.Literal('BUY')], { examples: ['SELL'] }),
          type: Type.Union(
            [
              Type.Literal('LIMIT'),
              Type.Literal('MARKET'),
              Type.Literal('STOP_LOSS'),
              Type.Literal('STOP_LOSS_LIMIT'),
              Type.Literal('TAKE_PROFIT'),
              Type.Literal('TAKE_PROFIT_LIMIT'),
              Type.Literal('LIMIT_MAKER'),
            ],
            { examples: ['LIMIT'] },
          ),
          timeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')], {
              examples: ['GTC'],
            }),
          ),
          quantity: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quoteOrderQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          price: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newClientOrderId: Type.Optional(Type.String()),
          strategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          strategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          stopPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          trailingDelta: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          icebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newOrderRespType: Type.Optional(
            Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
          ),
          selfTradePreventionMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('EXPIRE_TAKER'),
                Type.Literal('EXPIRE_MAKER'),
                Type.Literal('EXPIRE_BOTH'),
                Type.Literal('NONE'),
              ],
              { examples: ['EXPIRE_TAKER'] },
            ),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          orderId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          origClientOrderId: Type.Optional(Type.String()),
          newClientOrderId: Type.Optional(Type.String()),
          cancelRestrictions: Type.Optional(
            Type.Union([Type.Literal('ONLY_NEW'), Type.Literal('ONLY_PARTIALLY_FILLED')], {
              examples: ['ONLY_NEW'],
            }),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Object({
                    cancelResult: Type.String({ examples: ['SUCCESS'] }),
                    newOrderResult: Type.String({ examples: ['SUCCESS'] }),
                    cancelResponse: Type.Object({
                      symbol: Type.String({ examples: ['BTCUSDT'] }),
                      origClientOrderId: Type.String({ examples: ['DnLo3vTAQcjha43lAZhZ0y'] }),
                      orderId: Type.Integer({ examples: [9] }),
                      orderListId: Type.Integer({ examples: [-1] }),
                      clientOrderId: Type.String({ examples: ['osxN3JXAtJvKvCqGeMWMVR'] }),
                      price: Type.String({ examples: ['0.01000000'] }),
                      origQty: Type.String({ examples: ['0.000100'] }),
                      executedQty: Type.String({ examples: ['0.00000000'] }),
                      cummulativeQuoteQty: Type.String({ examples: ['0.00000000'] }),
                      status: Type.String({ examples: ['CANCELED'] }),
                      timeInForce: Type.String({ examples: ['GTC'] }),
                      type: Type.String({ examples: ['LIMIT'] }),
                      side: Type.String({ examples: ['SELL'] }),
                      selfTradePreventionMode: Type.String({ examples: ['NONE'] }),
                      transactTime: Type.Optional(Type.Integer({ examples: [1507725176595] })),
                    }),
                    newOrderResponse: Type.Object({
                      symbol: Type.String({ examples: ['BTCUSDT'] }),
                      orderId: Type.Integer({ examples: [10] }),
                      orderListId: Type.Integer({ examples: [-1] }),
                      clientOrderId: Type.String({ examples: ['wOceeeOzNORyLiQfw7jd8S'] }),
                      transactTime: Type.Integer({ examples: [1652928801803] }),
                      price: Type.String({ examples: ['0.02000000'] }),
                      origQty: Type.String({ examples: ['0.040000'] }),
                      executedQty: Type.String({ examples: ['0.00000000'] }),
                      cummulativeQuoteQty: Type.String({ examples: ['0.00000000'] }),
                      status: Type.String({ examples: ['NEW'] }),
                      timeInForce: Type.String({ examples: ['GTC'] }),
                      type: Type.String({ examples: ['LIMIT'] }),
                      side: Type.String({ examples: ['BUY'] }),
                      workingTime: Type.Integer({ examples: [1669277163808] }),
                      fills: Type.Array(Type.String(), { maxItems: 0 }),
                      selfTradePreventionMode: Type.String({ examples: ['NONE'] }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          side: Type.Union([Type.Literal('SELL'), Type.Literal('BUY')], { examples: ['SELL'] }),
          type: Type.Union(
            [
              Type.Literal('LIMIT'),
              Type.Literal('MARKET'),
              Type.Literal('STOP_LOSS'),
              Type.Literal('STOP_LOSS_LIMIT'),
              Type.Literal('TAKE_PROFIT'),
              Type.Literal('TAKE_PROFIT_LIMIT'),
              Type.Literal('LIMIT_MAKER'),
            ],
            { examples: ['LIMIT'] },
          ),
          cancelReplaceMode: Type.String({ examples: ['STOP_ON_FAILURE'] }),
          cancelRestrictions: Type.Optional(
            Type.Union([Type.Literal('ONLY_NEW'), Type.Literal('ONLY_PARTIALLY_FILLED')], {
              examples: ['ONLY_NEW'],
            }),
          ),
          timeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')], {
              examples: ['GTC'],
            }),
          ),
          quantity: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quoteOrderQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          price: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cancelNewClientOrderId: Type.Optional(Type.String()),
          cancelOrigClientOrderId: Type.Optional(Type.String()),
          cancelOrderId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newClientOrderId: Type.Optional(Type.String()),
          strategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          strategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          stopPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          trailingDelta: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          icebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newOrderRespType: Type.Optional(
            Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
          ),
          selfTradePreventionMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('EXPIRE_TAKER'),
                Type.Literal('EXPIRE_MAKER'),
                Type.Literal('EXPIRE_BOTH'),
                Type.Literal('NONE'),
              ],
              { examples: ['EXPIRE_TAKER'] },
            ),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OrderDetailsSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.Optional(Type.String({ examples: ['BNBUSDT'] })),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(Type.Array(Type.Union([OrderSchema, OcoOrderSchema]))),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OrderDetailsSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          orderId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Object({
                    orderListId: Type.Integer({ examples: [1] }),
                    contingencyType: Type.String({ examples: ['OCO'] }),
                    listStatusType: Type.String({ examples: ['EXEC_STARTED'] }),
                    listOrderStatus: Type.String({ examples: ['EXECUTING'] }),
                    listClientOrderId: Type.String({ examples: ['lH1YDkuQKWiXVXHPSKYEIp'] }),
                    transactionTime: Type.Integer({ examples: [1710485608839] }),
                    symbol: Type.String({ examples: ['LTCBTC'] }),
                    orders: Type.Array(
                      Type.Object(
                        {
                          symbol: Type.String(),
                          orderId: Type.Integer(),
                          clientOrderId: Type.String(),
                        },
                        {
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
                        },
                      ),
                    ),
                    orderReports: Type.Array(
                      Type.Object({
                        symbol: Type.String(),
                        orderId: Type.Integer(),
                        orderListId: Type.Integer(),
                        clientOrderId: Type.String(),
                        transactTime: Type.Integer(),
                        price: Type.String(),
                        origQty: Type.String(),
                        executedQty: Type.String(),
                        cummulativeQuoteQty: Type.String(),
                        status: Type.String(),
                        timeInForce: Type.String(),
                        type: Type.String(),
                        side: Type.String(),
                        stopPrice: Type.String(),
                        workingTime: Type.Integer(),
                        selfTradePreventionMode: Type.String(),
                      }),
                      {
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
                      },
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          listClientOrderId: Type.Optional(Type.String()),
          side: Type.Union([Type.Literal('SELL'), Type.Literal('BUY')], { examples: ['SELL'] }),
          quantity: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          aboveType: Type.String(),
          aboveClientOrderId: Type.Optional(Type.String()),
          aboveIcebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          abovePrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aboveStopPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aboveTrailingDelta: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aboveTimeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')], {
              examples: ['GTC'],
            }),
          ),
          aboveStrategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aboveStrategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          belowType: Type.String(),
          belowClientOrderId: Type.Optional(Type.String()),
          belowIcebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          belowPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          belowStopPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          belowTrailingDelta: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          belowTimeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')], {
              examples: ['GTC'],
            }),
          ),
          belowStrategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          belowStrategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newOrderRespType: Type.Optional(
            Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
          ),
          selfTradePreventionMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('EXPIRE_TAKER'),
                Type.Literal('EXPIRE_MAKER'),
                Type.Literal('EXPIRE_BOTH'),
                Type.Literal('NONE'),
              ],
              { examples: ['EXPIRE_TAKER'] },
            ),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Object({
                    orderListId: Type.Integer({ examples: [0] }),
                    contingencyType: Type.String({ examples: ['OTO'] }),
                    listStatusType: Type.String({ examples: ['EXEC_STARTED'] }),
                    listOrderStatus: Type.String({ examples: ['EXECUTING'] }),
                    listClientOrderId: Type.String({ examples: ['yl2ERtcar1o25zcWtqVBTC'] }),
                    transactionTime: Type.Integer({ examples: [1712289389158] }),
                    symbol: Type.String({ examples: ['LTCBTC'] }),
                    orders: Type.Array(
                      Type.Object(
                        {
                          symbol: Type.String(),
                          orderId: Type.Integer(),
                          clientOrderId: Type.String(),
                        },
                        {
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
                        },
                      ),
                    ),
                    orderReports: Type.Array(
                      Type.Object(
                        {
                          symbol: Type.String(),
                          orderId: Type.Integer(),
                          orderListId: Type.Integer(),
                          clientOrderId: Type.String(),
                          transactTime: Type.Integer(),
                          price: Type.String(),
                          origQty: Type.String(),
                          executedQty: Type.String(),
                          cummulativeQuoteQty: Type.String(),
                          status: Type.String(),
                          timeInForce: Type.String(),
                          type: Type.String(),
                          side: Type.String(),
                          workingTime: Type.Integer(),
                          selfTradePreventionMode: Type.String(),
                        },
                        {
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
                        },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          listClientOrderId: Type.Optional(Type.String()),
          newOrderRespType: Type.Optional(
            Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
          ),
          selfTradePreventionMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('EXPIRE_TAKER'),
                Type.Literal('EXPIRE_MAKER'),
                Type.Literal('EXPIRE_BOTH'),
                Type.Literal('NONE'),
              ],
              { examples: ['EXPIRE_TAKER'] },
            ),
          ),
          workingType: Type.Union([Type.Literal('LIMIT'), Type.Literal('LIMIT_MAKER')]),
          workingSide: Type.Union([Type.Literal('BUY'), Type.Literal('SELL')]),
          workingClientOrderId: Type.Optional(Type.String()),
          workingPrice: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workingQuantity: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workingIcebergQty: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workingTimeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')]),
          ),
          workingStrategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          workingStrategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingType: Type.Union([
            Type.Literal('LIMIT'),
            Type.Literal('MARKET'),
            Type.Literal('STOP_LOSS'),
            Type.Literal('STOP_LOSS_LIMIT'),
            Type.Literal('TAKE_PROFIT'),
            Type.Literal('TAKE_PROFIT_LIMIT'),
            Type.Literal('LIMIT_MAKER'),
          ]),
          pendingSide: Type.Union([Type.Literal('BUY'), Type.Literal('SELL')]),
          pendingClientOrderId: Type.Optional(Type.String()),
          pendingPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingStopPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingTrailingDelta: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingQuantity: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          pendingIcebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingTimeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')]),
          ),
          pendingStrategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingStrategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Object({
                    orderListId: Type.Integer({ examples: [1] }),
                    contingencyType: Type.String({ examples: ['OTOCO'] }),
                    listStatusType: Type.String({ examples: ['EXEC_STARTED'] }),
                    listOrderStatus: Type.String({ examples: ['EXECUTING'] }),
                    listClientOrderId: Type.String({ examples: ['RumwQpBaDctlUu5jyG5rs0'] }),
                    transactionTime: Type.Integer({ examples: [1712291372842] }),
                    symbol: Type.String({ examples: ['LTCBTC'] }),
                    orders: Type.Array(
                      Type.Object(
                        {
                          symbol: Type.String(),
                          orderId: Type.Integer(),
                          clientOrderId: Type.String(),
                        },
                        {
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
                        },
                      ),
                    ),
                    orderReports: Type.Array(
                      Type.Object(
                        {
                          symbol: Type.String(),
                          orderId: Type.Integer(),
                          orderListId: Type.Integer(),
                          clientOrderId: Type.String(),
                          transactTime: Type.Integer(),
                          price: Type.String(),
                          origQty: Type.String(),
                          executedQty: Type.String(),
                          cummulativeQuoteQty: Type.String(),
                          status: Type.String(),
                          timeInForce: Type.String(),
                          type: Type.String(),
                          side: Type.String(),
                          workingTime: Type.Integer(),
                          selfTradePreventionMode: Type.String(),
                        },
                        {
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
                        },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          listClientOrderId: Type.Optional(Type.String()),
          newOrderRespType: Type.Optional(
            Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
          ),
          selfTradePreventionMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('EXPIRE_TAKER'),
                Type.Literal('EXPIRE_MAKER'),
                Type.Literal('EXPIRE_BOTH'),
                Type.Literal('NONE'),
              ],
              { examples: ['EXPIRE_TAKER'] },
            ),
          ),
          workingType: Type.Union([Type.Literal('LIMIT'), Type.Literal('LIMIT_MAKER')]),
          workingSide: Type.Union([Type.Literal('BUY'), Type.Literal('SELL')]),
          workingClientOrderId: Type.Optional(Type.String()),
          workingPrice: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workingQuantity: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workingIcebergQty: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workingTimeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')]),
          ),
          workingStrategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          workingStrategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingSide: Type.Union([Type.Literal('BUY'), Type.Literal('SELL')]),
          pendingQuantity: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          pendingAboveType: Type.Union([
            Type.Literal('LIMIT_MAKER'),
            Type.Literal('STOP_LOSS'),
            Type.Literal('STOP_LOSS_LIMIT'),
          ]),
          pendingAboveClientOrderId: Type.Optional(Type.String()),
          pendingAbovePrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingAboveStopPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingAboveTrailingDelta: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingAboveIcebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingAboveTimeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')]),
          ),
          pendingAboveStrategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingAboveStrategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingBelowType: Type.Optional(
            Type.Union([
              Type.Literal('LIMIT_MAKER'),
              Type.Literal('STOP_LOSS'),
              Type.Literal('STOP_LOSS_LIMIT'),
            ]),
          ),
          pendingBelowClientOrderId: Type.Optional(Type.String()),
          pendingBelowPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingBelowStopPrice: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingBelowTrailingDelta: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingBelowIcebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingBelowTimeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')]),
          ),
          pendingBelowStrategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pendingBelowStrategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Object({
                    orderListId: Type.Integer({ examples: [27] }),
                    contingencyType: Type.String({ examples: ['OCO'] }),
                    listStatusType: Type.String({ examples: ['EXEC_STARTED'] }),
                    listOrderStatus: Type.String({ examples: ['EXECUTING'] }),
                    listClientOrderId: Type.String({ examples: ['h2USkA5YQpaXHPIrkd96xE'] }),
                    transactionTime: Type.Integer({ examples: [1565245656253] }),
                    symbol: Type.String({ examples: ['LTCBTC'] }),
                    orders: Type.Array(
                      Type.Object(
                        {
                          symbol: Type.String(),
                          orderId: Type.Integer(),
                          clientOrderId: Type.String(),
                        },
                        {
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
                        },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orderListId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          origClientOrderId: Type.Optional(Type.String()),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OcoOrderSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          orderListId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          listClientOrderId: Type.Optional(Type.String()),
          newClientOrderId: Type.Optional(Type.String()),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      orderListId: Type.Integer({ examples: [29] }),
                      contingencyType: Type.String({ examples: ['OCO'] }),
                      listStatusType: Type.String({ examples: ['EXEC_STARTED'] }),
                      listOrderStatus: Type.String({ examples: ['EXECUTING'] }),
                      listClientOrderId: Type.String({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] }),
                      transactionTime: Type.Integer({ examples: [1565245913483] }),
                      symbol: Type.String({ examples: ['LTCBTC'] }),
                      isIsolated: Type.Boolean(),
                      orders: Type.Array(
                        Type.Object(
                          {
                            symbol: Type.String(),
                            orderId: Type.Integer(),
                            clientOrderId: Type.String(),
                          },
                          {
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
                          },
                        ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      orderListId: Type.Integer({ examples: [31] }),
                      contingencyType: Type.String({ examples: ['OCO'] }),
                      listStatusType: Type.String({ examples: ['EXEC_STARTED'] }),
                      listOrderStatus: Type.String({ examples: ['EXECUTING'] }),
                      listClientOrderId: Type.String({ examples: ['wuB13fmulKj3YjdqWEcsnp'] }),
                      transactionTime: Type.Integer({ examples: [1565246080644] }),
                      symbol: Type.String({ examples: ['LTCBTC'] }),
                      orders: Type.Array(
                        Type.Object(
                          {
                            symbol: Type.String(),
                            orderId: Type.Integer(),
                            clientOrderId: Type.String(),
                          },
                          {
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
                          },
                        ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Object({
                    symbol: Type.String({ examples: ['BTCUSDT'] }),
                    orderId: Type.Integer({ examples: [2] }),
                    orderListId: Type.Integer({ examples: [-1] }),
                    clientOrderId: Type.String({ examples: ['sBI1KM6nNtOfj5tccZSKly'] }),
                    transactTime: Type.Integer({ examples: [1689149087774] }),
                    price: Type.String({ examples: ['31000.00000000'] }),
                    origQty: Type.String({ examples: ['0.50000000'] }),
                    executedQty: Type.String({ examples: ['0.50000000'] }),
                    cummulativeQuoteQty: Type.String({ examples: ['14000.00000000'] }),
                    status: Type.String({ examples: ['FILLED'] }),
                    timeInForce: Type.String({ examples: ['GTC'] }),
                    type: Type.String({ examples: ['LIMIT'] }),
                    side: Type.String({ examples: ['BUY'] }),
                    workingTime: Type.Integer({ examples: [1689149087774] }),
                    fills: Type.Array(
                      Type.Object({
                        matchType: Type.String({ examples: ['ONE_PARTY_TRADE_REPORT'] }),
                        price: Type.String({ examples: ['28000.00000000'] }),
                        qty: Type.String({ examples: ['0.50000000'] }),
                        commission: Type.String({ examples: ['0.00000000'] }),
                        commissionAsset: Type.String({ examples: ['BTC'] }),
                        tradeId: Type.Integer({ examples: [-1] }),
                        allocId: Type.Integer({ examples: [0] }),
                      }),
                    ),
                    workingFloor: Type.String({ examples: ['SOR'] }),
                    selfTradePreventionMode: Type.String({ examples: ['NONE'] }),
                    usedSor: Type.Boolean({ examples: [true] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          side: Type.Union([Type.Literal('SELL'), Type.Literal('BUY')], { examples: ['SELL'] }),
          type: Type.Union(
            [
              Type.Literal('LIMIT'),
              Type.Literal('MARKET'),
              Type.Literal('STOP_LOSS'),
              Type.Literal('STOP_LOSS_LIMIT'),
              Type.Literal('TAKE_PROFIT'),
              Type.Literal('TAKE_PROFIT_LIMIT'),
              Type.Literal('LIMIT_MAKER'),
            ],
            { examples: ['LIMIT'] },
          ),
          timeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')], {
              examples: ['GTC'],
            }),
          ),
          quantity: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          price: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newClientOrderId: Type.Optional(Type.String()),
          strategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          strategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          icebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newOrderRespType: Type.Optional(
            Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
          ),
          selfTradePreventionMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('EXPIRE_TAKER'),
                Type.Literal('EXPIRE_MAKER'),
                Type.Literal('EXPIRE_BOTH'),
                Type.Literal('NONE'),
              ],
              { examples: ['EXPIRE_TAKER'] },
            ),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          side: Type.Union([Type.Literal('SELL'), Type.Literal('BUY')], { examples: ['SELL'] }),
          type: Type.Union(
            [
              Type.Literal('LIMIT'),
              Type.Literal('MARKET'),
              Type.Literal('STOP_LOSS'),
              Type.Literal('STOP_LOSS_LIMIT'),
              Type.Literal('TAKE_PROFIT'),
              Type.Literal('TAKE_PROFIT_LIMIT'),
              Type.Literal('LIMIT_MAKER'),
            ],
            { examples: ['LIMIT'] },
          ),
          timeInForce: Type.Optional(
            Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')], {
              examples: ['GTC'],
            }),
          ),
          quantity: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          price: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newClientOrderId: Type.Optional(Type.String()),
          strategyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          strategyType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          icebergQty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          newOrderRespType: Type.Optional(
            Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
          ),
          selfTradePreventionMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('EXPIRE_TAKER'),
                Type.Literal('EXPIRE_MAKER'),
                Type.Literal('EXPIRE_BOTH'),
                Type.Literal('NONE'),
              ],
              { examples: ['EXPIRE_TAKER'] },
            ),
          ),
          computeCommissionRates: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MyTradeSchema))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          orderId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      rateLimitType: Type.String(),
                      interval: Type.String(),
                      intervalNum: Type.Integer(),
                      limit: Type.Integer(),
                      count: Type.Optional(Type.Integer()),
                    }),
                    {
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
                    },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      symbol: Type.String({ examples: ['BTCUSDT'] }),
                      preventedMatchId: Type.Integer({ examples: [1] }),
                      takerOrderId: Type.Integer({ examples: [5] }),
                      makerOrderId: Type.Integer({ examples: [3] }),
                      tradeGroupId: Type.Integer({ examples: [1] }),
                      selfTradePreventionMode: Type.String({ examples: ['EXPIRE_MAKER'] }),
                      price: Type.String({ examples: ['1.100000'] }),
                      makerPreventedQuantity: Type.String({ examples: ['1.300000'] }),
                      transactTime: Type.Integer({ examples: [1669101687094] }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          preventedMatchId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromPreventedMatchId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      symbol: Type.String({ examples: ['BTCUSDT'] }),
                      allocationId: Type.Integer({ examples: [0] }),
                      allocationType: Type.String({ examples: ['SOR'] }),
                      orderId: Type.Integer({ examples: [1] }),
                      orderListId: Type.Integer({ examples: [-1] }),
                      price: Type.String({ examples: ['1.00000000'] }),
                      qty: Type.String({ examples: ['5.00000000'] }),
                      quoteQty: Type.String({ examples: ['5.00000000'] }),
                      commission: Type.String({ examples: ['0.00000000'] }),
                      commissionAsset: Type.String({ examples: ['BTC'] }),
                      time: Type.Integer({ examples: [1687506878118] }),
                      isBuyer: Type.Boolean({ examples: [true] }),
                      isMaker: Type.Boolean({ examples: [false] }),
                      isAllocator: Type.Boolean({ examples: [false] }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          startTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromAllocationId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          recvWindow: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
                toStandardSchemaV1(
                  Type.Object({
                    symbol: Type.String({ examples: ['BTCUSDT'] }),
                    standardCommission: Type.Object(
                      {
                        maker: Type.String({ examples: ['0.00000010'] }),
                        taker: Type.String({ examples: ['0.00000020'] }),
                        buyer: Type.String({ examples: ['0.00000030'] }),
                        seller: Type.String({ examples: ['0.00000040'] }),
                      },
                      { description: 'Standard commission rates on trades from the order.' },
                    ),
                    taxCommission: Type.Object(
                      {
                        maker: Type.String({ examples: ['0.00000112'] }),
                        taker: Type.String({ examples: ['0.00000114'] }),
                        buyer: Type.String({ examples: ['0.00000118'] }),
                        seller: Type.String({ examples: ['0.00000116'] }),
                      },
                      { description: 'Tax commission rates for trades from the order.' },
                    ),
                    discount: Type.Object(
                      {
                        enabledForAccount: Type.Optional(Type.Boolean({ examples: [true] })),
                        enabledForSymbol: Type.Optional(Type.Boolean({ examples: [true] })),
                        discountAsset: Type.Optional(Type.String({ examples: ['BNB'] })),
                        discount: Type.Optional(
                          Type.String({
                            description:
                              'Standard commission is reduced by this rate when paying commission in BNB.',
                            examples: ['0.25000000'],
                          }),
                        ),
                      },
                      { description: 'Discount commission when paying in BNB.' },
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String({ examples: ['BNBUSDT'] }),
          timestamp: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          listenKey: Type.Optional(
            Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    listenKey: Type.String({
                      examples: [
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          listenKey: Type.Optional(
            Type.String({
              examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
