import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SortSchema,
  StockAdjustmentSchema,
  StockAuctionFeedSchema,
  StockAuctionsRespSchema,
  StockAuctionsRespSingleSchema,
  StockBarsRespSchema,
  StockBarsRespSingleSchema,
  StockConditionsSchema,
  StockExchangesSchema,
  StockHistoricalFeedSchema,
  StockLatestBarsRespSchema,
  StockLatestBarsRespSingleSchema,
  StockLatestFeedSchema,
  StockLatestQuotesRespSchema,
  StockLatestQuotesRespSingleSchema,
  StockLatestTradesRespSchema,
  StockLatestTradesRespSingleSchema,
  StockQuotesRespSchema,
  StockQuotesRespSingleSchema,
  StockSnapshotsRespSchema,
  StockSnapshotsRespSingleSchema,
  StockTradesRespSchema,
  StockTradesRespSingleSchema,
  _400Response,
  _401Response,
  _403Response,
  _429Response,
  _500Response,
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

export const v2Handler = new Hono()
  .get(
    '/v2/stocks/:symbol/auctions',
    describeRoute({
      description:
        'The historical auctions endpoint provides auction prices for the given stock symbol between the specified dates.\n',
      operationId: 'StockAuctionSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                auctions: {
                  value: {
                    auctions: [
                      {
                        c: [{ c: 'M', p: 221.7, t: '2022-10-13T20:00:00.152902912Z', x: 'P' }],
                        d: '2022-10-13',
                        o: [
                          { c: 'Q', p: 208.37, t: '2022-10-13T13:30:00.068034304Z', x: 'P' },
                          { c: 'O', p: 208.49, t: '2022-10-13T13:30:01.079567733Z', x: 'Q' },
                          { c: 'Q', p: 208.49, t: '2022-10-13T13:30:01.090802222Z', x: 'Q' },
                        ],
                      },
                    ],
                    next_page_token: 'MjAyMi0xMC0xM1QyMDowMDowMC4xNTI5MDI5MTJafFA=',
                    symbol: 'TSLA',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockAuctionsRespSingleSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical auctions (single)',
      tags: ['Stock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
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
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          asof: Type.Optional(Type.String()),
          feed: Type.Optional(StockAuctionFeedSchema),
          currency: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/bars',
    describeRoute({
      description:
        'The historical stock bars API provides aggregates for the stock symbol between the specified dates.',
      operationId: 'StockBarSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                bars: {
                  value: {
                    bars: [
                      {
                        c: 178.21,
                        h: 178.26,
                        l: 178.21,
                        n: 65,
                        o: 178.26,
                        t: '2022-01-03T09:00:00Z',
                        v: 1118,
                        vw: 178.235733,
                      },
                    ],
                    next_page_token: 'QUFQTHxNfDIwMjItMDEtMDNUMDk6MDA6MDAuMDAwMDAwMDAwWg==',
                    symbol: 'AAPL',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockBarsRespSingleSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical bars (single symbol)',
      tags: ['Stock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeframe: Type.String(),
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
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
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          adjustment: Type.Optional(
            Type.Array(StockAdjustmentSchema, { minItems: 1, default: ['raw'] }),
          ),
          asof: Type.Optional(Type.String()),
          feed: Type.Optional(StockHistoricalFeedSchema),
          currency: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/bars/latest',
    describeRoute({
      description:
        'The latest bar endpoint returns the latest minute bar for the given ticker symbol.\n',
      operationId: 'StockLatestBarSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                bar: {
                  value: {
                    bar: {
                      c: 173,
                      h: 173.04,
                      l: 172.98,
                      n: 49,
                      o: 172.98,
                      t: '2022-08-17T09:07:00Z',
                      v: 2748,
                      vw: 173.007817,
                    },
                    symbol: 'AAPL',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockLatestBarsRespSingleSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest bar (single symbol)',
      tags: ['Stock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          feed: Type.Optional(StockLatestFeedSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/quotes',
    describeRoute({
      description:
        'The historical stock quotes API provides quote data for a stock symbol between the specified dates.',
      operationId: 'StockQuoteSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                quotes: {
                  value: {
                    next_page_token: 'QUFQTHwyMDIyLTAxLTAzVDA5OjAwOjAwLjAyODI5NDQ1MVp8MjM3NjQ0Qzg=',
                    quotes: [
                      {
                        ap: 0,
                        as: 0,
                        ax: ' ',
                        bp: 177.92,
                        bs: 4,
                        bx: 'Q',
                        c: ['Y'],
                        t: '2022-01-03T09:00:00.028160898Z',
                        z: 'C',
                      },
                      {
                        ap: 178.8,
                        as: 4,
                        ax: 'Q',
                        bp: 177.92,
                        bs: 4,
                        bx: 'Q',
                        c: ['R'],
                        t: '2022-01-03T09:00:00.028294451Z',
                        z: 'C',
                      },
                    ],
                    symbol: 'AAPL',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockQuotesRespSingleSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical quotes (single symbol)',
      tags: ['Stock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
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
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          asof: Type.Optional(Type.String()),
          feed: Type.Optional(StockHistoricalFeedSchema),
          currency: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/quotes/latest',
    describeRoute({
      description:
        'The latest quote endpoint provides the latest best bid and ask prices for a given ticker symbol.\n',
      operationId: 'StockLatestQuoteSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                quotes: {
                  value: {
                    quote: {
                      ap: 172.7,
                      as: 1,
                      ax: 'Q',
                      bp: 172.6,
                      bs: 2,
                      bx: 'Q',
                      c: ['R'],
                      t: '2022-08-17T10:09:34.055031265Z',
                      z: 'C',
                    },
                    symbol: 'AAPL',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockLatestQuotesRespSingleSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest quote (single symbol)',
      tags: ['Stock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          feed: Type.Optional(StockLatestFeedSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/snapshot',
    describeRoute({
      description:
        'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar data for a given ticker symbol.\n',
      operationId: 'StockSnapshotSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                snapshot: {
                  value: {
                    dailyBar: {
                      c: 173.03,
                      h: 173.71,
                      l: 171.6618,
                      n: 515139,
                      o: 172.62,
                      t: '2022-08-16T04:00:00Z',
                      v: 56457696,
                      vw: 172.743391,
                    },
                    latestQuote: {
                      ap: 172.65,
                      as: 1,
                      ax: 'Q',
                      bp: 172.51,
                      bs: 1,
                      bx: 'P',
                      c: ['R'],
                      t: '2022-08-17T10:19:30.805564086Z',
                      z: 'C',
                    },
                    latestTrade: {
                      c: ['@', 'T'],
                      i: 1040,
                      p: 172.55,
                      s: 229,
                      t: '2022-08-17T10:19:30.735811394Z',
                      x: 'Q',
                      z: 'C',
                    },
                    minuteBar: {
                      c: 172.6,
                      h: 172.65,
                      l: 172.6,
                      n: 57,
                      o: 172.65,
                      t: '2022-08-17T10:18:00Z',
                      v: 3746,
                      vw: 172.618377,
                    },
                    prevDailyBar: {
                      c: 173.19,
                      h: 173.39,
                      l: 171.345,
                      n: 501626,
                      o: 171.5,
                      t: '2022-08-15T04:00:00Z',
                      v: 54091719,
                      vw: 172.625371,
                    },
                    symbol: 'AAPL',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockSnapshotsRespSingleSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Snapshot (single symbol)',
      tags: ['Stock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          feed: Type.Optional(StockLatestFeedSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/trades',
    describeRoute({
      description:
        'The historical stock trades API provides trade data for a stock symbol between the specified dates.',
      operationId: 'StockTradeSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                trades: {
                  value: {
                    next_page_token:
                      'QUFQTHwyMDIyLTAxLTAzVDE3OjAwOjAwLjAyOTU5MTQ3Nlp8UXwwOTIyMzM3MjAzNjg1NDg0OTY0Mg==',
                    symbol: 'AAPL',
                    trades: [
                      {
                        c: ['@', 'I'],
                        i: 73833,
                        p: 181.47,
                        s: 1,
                        t: '2022-01-03T17:00:00.029591476Z',
                        x: 'Q',
                        z: 'C',
                      },
                      {
                        c: ['@', 'I'],
                        i: 73834,
                        p: 181.47,
                        s: 1,
                        t: '2022-01-03T17:00:00.029591476Z',
                        x: 'Q',
                        z: 'C',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockTradesRespSingleSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical trades (single symbol)',
      tags: ['Stock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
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
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          asof: Type.Optional(Type.String()),
          feed: Type.Optional(StockHistoricalFeedSchema),
          currency: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/:symbol/trades/latest',
    describeRoute({
      description:
        'The latest trade endpoint provides the latest trade for the given ticker symbol.\n\nTrades with any conditions that causes them to not update the bar price are excluded. For example a trade with condition `I` (odd lot) will never appear on this endpoint. You can find the complete list of excluded conditions in [this FAQ](https://docs.alpaca.markets/docs/market-data-faq#how-are-bars-aggregated).',
      operationId: 'StockLatestTradeSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                trade: {
                  value: {
                    symbol: 'AAPL',
                    trade: {
                      c: ['@', 'T'],
                      i: 689,
                      p: 172.6,
                      s: 100,
                      t: '2022-08-17T09:53:16.845580544Z',
                      x: 'P',
                      z: 'C',
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockLatestTradesRespSingleSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest trade (single symbol)',
      tags: ['Stock'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          feed: Type.Optional(StockLatestFeedSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/auctions',
    describeRoute({
      description:
        'The historical auctions endpoint provides auction prices for a list of stock symbols between the specified dates.\n',
      operationId: 'StockAuctions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                auction: {
                  value: {
                    auctions: {
                      AAPL: [
                        {
                          c: [
                            { c: '6', p: 138.36, t: '2022-10-12T20:00:00.120649216Z', x: 'P' },
                            { c: 'M', p: 138.36, t: '2022-10-12T20:00:00.125925888Z', x: 'P' },
                            { c: '6', p: 138.34, t: '2022-10-12T20:00:00.875570864Z', x: 'Q' },
                            { c: 'M', p: 138.34, t: '2022-10-12T20:00:00.875603021Z', x: 'Q' },
                          ],
                          d: '2022-10-12',
                          o: [
                            { c: 'Q', p: 139.12, t: '2022-10-12T13:30:00.188390144Z', x: 'P' },
                            { c: 'O', p: 138.99, t: '2022-10-12T13:30:01.474665705Z', x: 'Q' },
                            { c: 'Q', p: 138.99, t: '2022-10-12T13:30:01.475216565Z', x: 'Q' },
                          ],
                        },
                        {
                          c: [{ c: 'M', p: 142.94, t: '2022-10-13T20:00:00.166980864Z', x: 'P' }],
                          d: '2022-10-13',
                          o: [
                            { c: 'Q', p: 134.8, t: '2022-10-13T13:30:00.20304384Z', x: 'P' },
                            { c: 'O', p: 135, t: '2022-10-13T13:30:01.688322951Z', x: 'Q' },
                            { c: 'Q', p: 135, t: '2022-10-13T13:30:01.699259366Z', x: 'Q' },
                          ],
                        },
                      ],
                      TSLA: [
                        {
                          c: [
                            { c: 'M', p: 217.23, t: '2022-10-12T20:00:00.124164096Z', x: 'P' },
                            { c: '6', p: 217.24, t: '2022-10-12T20:00:00.469874365Z', x: 'Q' },
                            { c: 'M', p: 217.24, t: '2022-10-12T20:00:00.469912641Z', x: 'Q' },
                          ],
                          d: '2022-10-12',
                          o: [
                            { c: 'Q', p: 215.39, t: '2022-10-12T13:30:00.065736192Z', x: 'P' },
                            { c: 'O', p: 215.79, t: '2022-10-12T13:30:01.349399539Z', x: 'Q' },
                            { c: 'Q', p: 215.79, t: '2022-10-12T13:30:01.349965972Z', x: 'Q' },
                          ],
                        },
                        {
                          c: [{ c: 'M', p: 221.7, t: '2022-10-13T20:00:00.152902912Z', x: 'P' }],
                          d: '2022-10-13',
                          o: [
                            { c: 'Q', p: 208.37, t: '2022-10-13T13:30:00.068034304Z', x: 'P' },
                            { c: 'O', p: 208.49, t: '2022-10-13T13:30:01.079567733Z', x: 'Q' },
                            { c: 'Q', p: 208.49, t: '2022-10-13T13:30:01.090802222Z', x: 'Q' },
                          ],
                        },
                      ],
                    },
                    next_page_token: 'MjAyMi0xMC0xM1QyMDowMDowMC4xNTI5MDI5MTJafFA=',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockAuctionsRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical auctions',
      tags: ['Stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbols: Type.String(),
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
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
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          asof: Type.Optional(Type.String()),
          feed: Type.Optional(StockAuctionFeedSchema),
          currency: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/bars',
    describeRoute({
      description:
        'The historical stock bars API provides aggregates for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by bar timestamp. This means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
      operationId: 'StockBars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                bars: {
                  value: {
                    bars: {
                      AAPL: [
                        {
                          c: 178.21,
                          h: 178.26,
                          l: 178.21,
                          n: 65,
                          o: 178.26,
                          t: '2022-01-03T09:00:00Z',
                          v: 1118,
                          vw: 178.235733,
                        },
                      ],
                    },
                    next_page_token: 'QUFQTHxNfDIwMjItMDEtMDNUMDk6MDA6MDAuMDAwMDAwMDAwWg==',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockBarsRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical bars',
      tags: ['Stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbols: Type.String(),
          timeframe: Type.String(),
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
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
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          adjustment: Type.Optional(
            Type.Array(StockAdjustmentSchema, { minItems: 1, default: ['raw'] }),
          ),
          asof: Type.Optional(Type.String()),
          feed: Type.Optional(StockHistoricalFeedSchema),
          currency: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/bars/latest',
    describeRoute({
      description:
        'The latest bars endpoint provides the latest minute bar for the given ticker symbols.\n',
      operationId: 'StockLatestBars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                bars: {
                  value: {
                    bars: {
                      AAPL: {
                        c: 172.79,
                        h: 172.81,
                        l: 172.78,
                        n: 20,
                        o: 172.81,
                        t: '2022-08-17T08:58:00Z',
                        v: 1002,
                        vw: 172.791417,
                      },
                      TSLA: {
                        c: 914.3,
                        h: 914.3,
                        l: 914.3,
                        n: 20,
                        o: 914.3,
                        t: '2022-08-17T08:57:00Z',
                        v: 751,
                        vw: 914.294634,
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockLatestBarsRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest bars',
      tags: ['Stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbols: Type.String(),
          feed: Type.Optional(StockLatestFeedSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/meta/conditions/:ticktype',
    describeRoute({
      description: 'Returns the mapping between the condition codes and names.',
      operationId: 'StockMetaConditions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StockConditionsSchema)) },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Condition codes',
      tags: ['Stock'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ ticktype: Type.Union([Type.Literal('trade'), Type.Literal('quote')]) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tape: Type.Union([Type.Literal('A'), Type.Literal('B'), Type.Literal('C')]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/meta/exchanges',
    describeRoute({
      description:
        'Returns the mapping between the stock exchange codes and the corresponding exchange names.\n',
      operationId: 'StockMetaExchanges',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StockExchangesSchema)) },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Exchange codes',
      tags: ['Stock'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/quotes',
    describeRoute({
      description:
        'The historical stock quotes API provides quote data for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by the quote timestamp. This means that you are likely to see only one symbol in your first response if there are enough quotes for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any quotes were found for them.',
      operationId: 'StockQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                quotes: {
                  value: {
                    next_page_token: 'QUFQTHwyMDIyLTAxLTAzVDA5OjAwOjAwLjAyODI5NDQ1MVp8MjM3NjQ0Qzg=',
                    quotes: {
                      AAPL: [
                        {
                          ap: 0,
                          as: 0,
                          ax: ' ',
                          bp: 177.92,
                          bs: 4,
                          bx: 'Q',
                          c: ['Y'],
                          t: '2022-01-03T09:00:00.028160898Z',
                          z: 'C',
                        },
                        {
                          ap: 178.8,
                          as: 4,
                          ax: 'Q',
                          bp: 177.92,
                          bs: 4,
                          bx: 'Q',
                          c: ['R'],
                          t: '2022-01-03T09:00:00.028294451Z',
                          z: 'C',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockQuotesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical quotes',
      tags: ['Stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbols: Type.String(),
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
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
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          asof: Type.Optional(Type.String()),
          feed: Type.Optional(StockHistoricalFeedSchema),
          currency: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/quotes/latest',
    describeRoute({
      description:
        'The latest quotes endpoint provides the latest best bid and ask prices for the given ticker symbols.\n',
      operationId: 'StockLatestQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                quotes: {
                  value: {
                    quotes: {
                      AAPL: {
                        ap: 172.7,
                        as: 1,
                        ax: 'Q',
                        bp: 172.62,
                        bs: 2,
                        bx: 'Q',
                        c: ['R'],
                        t: '2022-08-17T10:07:40.286587431Z',
                        z: 'C',
                      },
                      TSLA: {
                        ap: 911.6,
                        as: 1,
                        ax: 'Q',
                        bp: 911.3,
                        bs: 1,
                        bx: 'K',
                        c: ['R'],
                        t: '2022-08-17T10:07:49.387064037Z',
                        z: 'C',
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockLatestQuotesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest quotes',
      tags: ['Stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbols: Type.String(),
          feed: Type.Optional(StockLatestFeedSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/snapshots',
    describeRoute({
      description:
        'The snapshot endpoint for multiple tickers provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar data for each given ticker symbol.\n',
      operationId: 'StockSnapshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                snapshots: {
                  value: {
                    AAPL: {
                      dailyBar: {
                        c: 173.03,
                        h: 173.71,
                        l: 171.6618,
                        n: 515139,
                        o: 172.62,
                        t: '2022-08-16T04:00:00Z',
                        v: 56457696,
                        vw: 172.743391,
                      },
                      latestQuote: {
                        ap: 172.7,
                        as: 5,
                        ax: 'Q',
                        bp: 172.6,
                        bs: 2,
                        bx: 'Q',
                        c: ['R'],
                        t: '2022-08-17T10:18:27.052763263Z',
                        z: 'C',
                      },
                      latestTrade: {
                        c: ['@', 'T'],
                        i: 1011,
                        p: 172.61,
                        s: 160,
                        t: '2022-08-17T10:18:24.114694956Z',
                        x: 'Q',
                        z: 'C',
                      },
                      minuteBar: {
                        c: 172.69,
                        h: 172.69,
                        l: 172.69,
                        n: 3,
                        o: 172.69,
                        t: '2022-08-17T10:16:00Z',
                        v: 106,
                        vw: 172.688113,
                      },
                      prevDailyBar: {
                        c: 173.19,
                        h: 173.39,
                        l: 171.345,
                        n: 501626,
                        o: 171.5,
                        t: '2022-08-15T04:00:00Z',
                        v: 54091719,
                        vw: 172.625371,
                      },
                    },
                    TSLA: {
                      dailyBar: {
                        c: 919.69,
                        h: 944,
                        l: 908.65,
                        n: 805572,
                        o: 935,
                        t: '2022-08-16T04:00:00Z',
                        v: 29378774,
                        vw: 925.215087,
                      },
                      latestQuote: {
                        ap: 911.75,
                        as: 4,
                        ax: 'P',
                        bp: 911.31,
                        bs: 1,
                        bx: 'Q',
                        c: ['R'],
                        t: '2022-08-17T10:18:23.84717767Z',
                        z: 'C',
                      },
                      latestTrade: {
                        c: ['@', 'T'],
                        i: 2047,
                        p: 911.99,
                        s: 100,
                        t: '2022-08-17T10:13:12.952851456Z',
                        x: 'P',
                        z: 'C',
                      },
                      minuteBar: {
                        c: 911.99,
                        h: 911.99,
                        l: 911.99,
                        n: 64,
                        o: 911.99,
                        t: '2022-08-17T10:13:00Z',
                        v: 740,
                        vw: 911.780405,
                      },
                      prevDailyBar: {
                        c: 927.96,
                        h: 939.4,
                        l: 903.69,
                        n: 825109,
                        o: 905.32,
                        t: '2022-08-15T04:00:00Z',
                        v: 29786389,
                        vw: 923.982755,
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockSnapshotsRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Snapshots',
      tags: ['Stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbols: Type.String(),
          feed: Type.Optional(StockLatestFeedSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/trades',
    describeRoute({
      description:
        'The historical stock trades API provides trade data for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first then by trade timestamp. This means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
      operationId: 'StockTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                trades: {
                  value: {
                    next_page_token:
                      'QUFQTHwyMDIyLTAxLTAzVDA5OjAwOjAwLjI0NDgzOTY4MFp8UHwwOTIyMzM3MjAzNjg1NDc3NTgxMA==',
                    trades: {
                      AAPL: [
                        {
                          c: ['@', 'T'],
                          i: 1,
                          p: 178.26,
                          s: 246,
                          t: '2022-01-03T09:00:00.086175744Z',
                          x: 'P',
                          z: 'C',
                        },
                        {
                          c: ['@', 'F', 'T', 'I'],
                          i: 2,
                          p: 178.26,
                          s: 1,
                          t: '2022-01-03T09:00:00.24483968Z',
                          x: 'P',
                          z: 'C',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockTradesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical trades',
      tags: ['Stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbols: Type.String(),
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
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
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          asof: Type.Optional(Type.String()),
          feed: Type.Optional(StockHistoricalFeedSchema),
          currency: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stocks/trades/latest',
    describeRoute({
      description:
        'The latest trades endpoint provides the latest trades for the given ticker symbols.\n\nTrades with any conditions that causes them to not update the bar price are excluded. For example a trade with condition `I` (odd lot) will never appear on this endpoint. You can find the complete list of excluded conditions in [this FAQ](https://docs.alpaca.markets/docs/market-data-faq#how-are-bars-aggregated).',
      operationId: 'StockLatestTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                trades: {
                  value: {
                    trades: {
                      AAPL: {
                        c: ['@', 'F', 'T'],
                        i: 826,
                        p: 172.78,
                        s: 100,
                        t: '2022-08-17T09:50:43.361102308Z',
                        x: 'Q',
                        z: 'C',
                      },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(StockLatestTradesRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest trades',
      tags: ['Stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          symbols: Type.String(),
          feed: Type.Optional(StockLatestFeedSchema),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'end-user-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
