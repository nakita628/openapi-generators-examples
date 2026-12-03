import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CryptoBarsRespSchema,
  CryptoHistoricalLocSchema,
  CryptoLatestBarsRespSchema,
  CryptoLatestLocSchema,
  CryptoLatestOrderbooksRespSchema,
  CryptoLatestQuotesRespSchema,
  CryptoLatestTradesRespSchema,
  CryptoQuotesRespSchema,
  CryptoSnapshotsRespSchema,
  CryptoTradesRespSchema,
  _400Response,
  _401Response,
  _403Response,
  _429Response,
  _500Response,
} from '../components'

export const v1beta3Handler = new Hono()
  .get(
    '/v1beta3/crypto/:loc/bars',
    describeRoute({
      description:
        'The crypto bars API provides historical aggregates for a list of crypto symbols between the specified dates.\n',
      operationId: 'CryptoBars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                bars: {
                  value: {
                    bars: {
                      'BTC/USD': [
                        {
                          c: 29003,
                          h: 29003,
                          l: 28999,
                          n: 4,
                          o: 28999,
                          t: '2022-05-27T10:18:00Z',
                          v: 0.01,
                          vw: 29001,
                        },
                      ],
                    },
                    next_page_token: 'MTY0MDk0ODkyMzAwMDAwMDAwMHwyNDg0MzE3MQ==',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CryptoBarsRespSchema)),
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
      tags: ['Crypto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoHistoricalLocSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          timeframe: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort data in ascending or descending order.' })
            .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/bars',
    describeRoute({
      description:
        'The latest multi-bars endpoint returns the latest minute-aggregated historical bar data for each of the crypto symbols provided.\n',
      operationId: 'CryptoLatestBars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                bars: {
                  value: {
                    bars: {
                      'BTC/USD': {
                        c: 29003,
                        h: 29003,
                        l: 28999,
                        n: 4,
                        o: 28999,
                        t: '2022-05-27T10:18:00Z',
                        v: 0.01,
                        vw: 29001,
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CryptoLatestBarsRespSchema)),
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
      tags: ['Crypto'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/orderbooks',
    describeRoute({
      description:
        'The latest orderbook endpoint returns the latest bid and ask orderbook for the crypto symbols provided.\n',
      operationId: 'CryptoLatestOrderbooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                orderbooks: {
                  value: {
                    orderbooks: {
                      'BTC/USD': {
                        a: [
                          { p: 20902, s: 0.0097 },
                          { p: 21444, s: 0 },
                        ],
                        b: [
                          { p: 20846, s: 0.1902 },
                          { p: 20350, s: 0 },
                        ],
                        t: '2022-06-24T08:00:14.137774336Z',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CryptoLatestOrderbooksRespSchema)),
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
      summary: 'Latest orderbook',
      tags: ['Crypto'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/quotes',
    describeRoute({
      description:
        'The latest quotes endpoint returns the latest bid and ask prices for the crypto symbols provided.\n',
      operationId: 'CryptoLatestQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                quotes: {
                  value: {
                    quotes: {
                      'BTC/USD': {
                        ap: 29059,
                        as: 3.252,
                        bp: 29058,
                        bs: 0.3544,
                        t: '2022-05-26T11:47:18.44347136Z',
                      },
                      'ETH/USD': {
                        ap: 1817.7,
                        as: 6.137,
                        bp: 1817,
                        bs: 4.76,
                        t: '2022-05-26T11:47:18.499478272Z',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CryptoLatestQuotesRespSchema)),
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
      tags: ['Crypto'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/trades',
    describeRoute({
      description:
        'The latest trades endpoint returns the latest trade data for the crypto symbols provided.\n',
      operationId: 'CryptoLatestTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                trades: {
                  value: {
                    trades: {
                      'BTC/USD': {
                        i: 31455289,
                        p: 29791,
                        s: 0.0016,
                        t: '2022-05-18T12:01:00.537052Z',
                        tks: 'S',
                      },
                      'ETH/USD': {
                        i: 31455287,
                        p: 2027.6,
                        s: 0.06,
                        t: '2022-05-18T12:01:00.363547Z',
                        tks: 'S',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CryptoLatestTradesRespSchema)),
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
      tags: ['Crypto'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/quotes',
    describeRoute({
      description:
        'The crypto quotes API provides historical quote data for a list of crypto symbols between the specified dates.\nThe oldest date to retrieve historical quotes of us-1 location is 14th October, 2025 12AM UTC.',
      operationId: 'CryptoQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                quotes: {
                  value: {
                    next_page_token: 'MTY1MzU2NzYzODQ5OTQ3ODI3Mnwx',
                    quotes: {
                      'BTC/USD': [
                        {
                          ap: 29059,
                          as: 3.252,
                          bp: 29058,
                          bs: 0.3544,
                          t: '2022-05-26T11:47:18.44347136Z',
                        },
                      ],
                      'ETH/USD': [
                        {
                          ap: 1817.7,
                          as: 6.137,
                          bp: 1817,
                          bs: 4.76,
                          t: '2022-05-26T11:47:18.499478272Z',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CryptoQuotesRespSchema)),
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
      tags: ['Crypto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoHistoricalLocSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort data in ascending or descending order.' })
            .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/snapshots',
    describeRoute({
      description:
        'The snapshots endpoint returns the latest trade, latest quote, latest minute bar, latest daily bar, and previous daily bar data for crypto symbols.\n',
      operationId: 'CryptoSnapshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                snapshots: {
                  value: {
                    snapshots: {
                      'BTC/USD': {
                        dailyBar: {
                          c: 31744,
                          h: 31807,
                          l: 31416,
                          n: 438,
                          o: 31660,
                          t: '2022-05-31T05:00:00Z',
                          v: 67.3518,
                          vw: 31582.7034526175,
                        },
                        latestQuote: {
                          ap: 31742,
                          as: 0.395,
                          bp: 31741,
                          bs: 0.395,
                          t: '2022-05-31T11:55:58.507608832Z',
                        },
                        latestTrade: {
                          i: 32396097,
                          p: 31744,
                          s: 0.0543,
                          t: '2022-05-31T11:53:45.027481Z',
                          tks: 'B',
                        },
                        minuteBar: {
                          c: 31744,
                          h: 31744,
                          l: 31744,
                          n: 2,
                          o: 31744,
                          t: '2022-05-31T11:53:00Z',
                          v: 0.0886,
                          vw: 31744,
                        },
                        prevDailyBar: {
                          c: 31649,
                          h: 32251,
                          l: 30251,
                          n: 8221,
                          o: 30310,
                          t: '2022-05-30T05:00:00Z',
                          v: 1856.4065,
                          vw: 30877.2751897281,
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CryptoSnapshotsRespSchema)),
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
      tags: ['Crypto'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/trades',
    describeRoute({
      description:
        'The crypto trades API provides historical trade data for a list of crypto symbols between the specified dates.\n',
      operationId: 'CryptoTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                trades: {
                  value: {
                    next_page_token: 'MTY1MzA1MDgwMDAwMDAwMDAwMHwzMTQ1NTI4OQ==',
                    trades: {
                      'BTC/USD': [
                        {
                          i: 31455289,
                          p: 29791,
                          s: 0.0016,
                          t: '2022-05-18T12:01:00.537052Z',
                          tks: 'S',
                        },
                      ],
                      'ETH/USD': [
                        {
                          i: 31455287,
                          p: 2027.6,
                          s: 0.06,
                          t: '2022-05-18T12:01:00.363547Z',
                          tks: 'S',
                        },
                        {
                          i: 31455288,
                          p: 2027.6,
                          s: 0.136,
                          t: '2022-05-18T12:01:00.363547Z',
                          tks: 'S',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CryptoTradesRespSchema)),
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
      tags: ['Crypto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoHistoricalLocSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          page_token: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort data in ascending or descending order.' })
            .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
