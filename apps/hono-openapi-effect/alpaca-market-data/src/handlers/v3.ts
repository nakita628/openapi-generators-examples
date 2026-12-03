import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  StockV3BarsRespSchema,
  StockV3HistoricalFeedSchema,
  StockV3LatestBarsRespSchema,
  StockV3LatestFeedSchema,
  StockV3LatestQuotesRespSchema,
  StockV3LatestTradesRespSchema,
  StockV3QuotesRespSchema,
  StockV3SnapshotsRespSchema,
  StockV3TradesRespSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _429Response,
  _500Response,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/stocks/:feed/bars',
    describeRoute({
      description:
        "The historical bars API provides aggregates for a list of symbols between the specified times.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n\nDaily, weekly and monthly bars start at midnight in the market's time zone. Weekly bars start on the market's first trading day of the week.\n\nThe bars of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.\n",
      operationId: 'StockV3Bars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                xlon: {
                  summary: 'VOD:XLON daily bars on the xlon feed, two per page',
                  value: {
                    bars: {
                      'VOD:XLON': [
                        {
                          c: '116.95',
                          h: '117.506',
                          l: '115.6',
                          n: '4274',
                          o: '116.1',
                          t: '2026-11-09T00:00:00Z',
                          v: '41294069',
                          vw: '116.842699',
                        },
                        {
                          c: '116.6281',
                          h: '119.05',
                          l: '114.3',
                          n: '7210',
                          o: '117.05',
                          t: '2026-11-10T00:00:00Z',
                          v: '98346873',
                          vw: '116.519345',
                        },
                      ],
                    },
                    next_page_token: 'MURheXxWT0Q6WExPTnxEfDE3OTQzNTUyMDAwMDAwMDAwMDA=',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(StockV3BarsRespSchema)),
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
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical bars',
      tags: ['Stock v3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3HistoricalFeedSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          timeframe: Schema.String,
          start: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          sort: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort data in ascending or descending order.' })
            .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/bars',
    describeRoute({
      description:
        'The latest bars endpoint provides the latest minute bar for the given symbols.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Latest bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
      operationId: 'StockV3LatestBars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                euroctp: {
                  summary: 'BMW:XETR on the euroctp feed after the close of 2026-11-13',
                  value: {
                    bars: {
                      'BMW:XETR': {
                        c: '57.92',
                        h: '57.92',
                        l: '57.92',
                        n: '1',
                        o: '57.92',
                        t: '2026-11-13T21:58:00Z',
                        v: '87',
                        vw: '57.92',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(StockV3LatestBarsRespSchema)),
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
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest bars',
      tags: ['Stock v3'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3LatestFeedSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/quotes',
    describeRoute({
      description:
        'The latest quotes endpoint provides the latest best bid and ask prices for the given symbols.\n',
      operationId: 'StockV3LatestQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                xlon: {
                  summary: 'VOD:XLON on the xlon feed after the close of 2026-11-13',
                  value: {
                    quotes: {
                      'VOD:XLON': {
                        ap: '120',
                        as: '55563',
                        bp: '114.2',
                        bs: '4000',
                        t: '2026-11-13T17:30:00.12296Z',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(StockV3LatestQuotesRespSchema)),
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
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest quotes',
      tags: ['Stock v3'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3LatestFeedSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/latest/trades',
    describeRoute({
      description: 'The latest trades endpoint provides the latest trade for the given symbols.\n',
      operationId: 'StockV3LatestTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                euroctp: {
                  summary: 'BMW:XETR on the euroctp feed after the close of 2026-11-13',
                  value: {
                    trades: {
                      'BMW:XETR': {
                        m: 'SINT',
                        p: '57.92',
                        s: '87',
                        t: '2026-11-13T21:58:07.933045226Z',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(StockV3LatestTradesRespSchema)),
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
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Latest trades',
      tags: ['Stock v3'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3LatestFeedSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/quotes',
    describeRoute({
      description:
        'The historical quotes API provides quote data for a list of symbols between the specified times.\n\nThe quotes of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.\n',
      operationId: 'StockV3Quotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                euroctp: {
                  summary: 'ENI:XMIL best bid and offer on the euroctp feed, three per page',
                  value: {
                    next_page_token:
                      'cXVvdGVzfEVOSTpYTUlMfDE3OTQ0OTAyMDMwOTM4NDAwMDB8WFhYWHwyNS42MjV8NTI0fDI1LjYzfDc3Nw==',
                    quotes: {
                      'ENI:XMIL': [
                        {
                          ap: '25.63',
                          as: '777',
                          bp: '25.62',
                          bs: '2045',
                          t: '2026-11-12T13:30:00.52471Z',
                        },
                        {
                          ap: '25.63',
                          as: '777',
                          bp: '25.62',
                          bs: '2033',
                          t: '2026-11-12T13:30:01.79933Z',
                        },
                        {
                          ap: '25.63',
                          as: '777',
                          bp: '25.62',
                          bs: '4343',
                          t: '2026-11-12T13:30:02.87255Z',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(StockV3QuotesRespSchema)),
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
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical quotes',
      tags: ['Stock v3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3HistoricalFeedSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          start: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          sort: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort data in ascending or descending order.' })
            .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/snapshots',
    describeRoute({
      description:
        'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar for each requested symbol.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Trades, bars, and snapshots may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
      operationId: 'StockV3Snapshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                euroctp: {
                  summary: 'BMW:XETR on the euroctp feed after the close of 2026-11-13',
                  value: {
                    snapshots: {
                      'BMW:XETR': {
                        daily_bar: {
                          c: '57.92',
                          h: '57.98',
                          l: '56.7',
                          n: '12829',
                          o: '57.08',
                          t: '2026-11-12T23:00:00Z',
                          v: '2044549',
                          vw: '57.541271',
                        },
                        latest_quote: {
                          ap: '59.2',
                          as: '150',
                          bp: '55.84',
                          bs: '300',
                          t: '2026-11-13T18:48:19.89115Z',
                        },
                        latest_trade: {
                          m: 'SINT',
                          p: '57.92',
                          s: '87',
                          t: '2026-11-13T21:58:07.933045226Z',
                        },
                        minute_bar: {
                          c: '57.92',
                          h: '57.92',
                          l: '57.92',
                          n: '1',
                          o: '57.92',
                          t: '2026-11-13T21:58:00Z',
                          v: '87',
                          vw: '57.92',
                        },
                        prev_daily_bar: {
                          c: '56.76',
                          h: '58.8',
                          l: '56.76',
                          n: '15403',
                          o: '58.32',
                          t: '2026-11-11T23:00:00Z',
                          v: '4858215',
                          vw: '57.939011',
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(StockV3SnapshotsRespSchema)),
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
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Snapshots',
      tags: ['Stock v3'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3LatestFeedSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stocks/:feed/trades',
    describeRoute({
      description:
        'The historical trades API provides trade data for a list of symbols between the specified times.\n\nThe trades of each symbol are sorted by timestamp. The order of symbols is not guaranteed. A page can contain one symbol when that symbol fills `page_size`. Continue with `next_page_token`.\n',
      operationId: 'StockV3Trades',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                euroctp: {
                  summary: 'BMW:XETR trades from several venues on the euroctp feed',
                  value: {
                    next_page_token: 'dHJhZGVzfEJNVzpYRVRSfDE3OTQ0OTAyNDgxNjYwNDg4MzJ8RVJGUXww',
                    trades: {
                      'BMW:XETR': [
                        { m: 'XGAT', p: '57.14', s: '400', t: '2026-11-12T13:30:41.54608138Z' },
                        { m: 'CEUX', p: '57.14', s: '10', t: '2026-11-12T13:30:43.05075Z' },
                        { m: 'CEUX', p: '57.14', s: '11', t: '2026-11-12T13:30:43.05077Z' },
                        { m: 'TQEX', p: '57.16', s: '287', t: '2026-11-12T13:30:44.37277Z' },
                        { m: 'XETA', p: '57.16', s: '449', t: '2026-11-12T13:30:48.16554Z' },
                      ],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(StockV3TradesRespSchema)),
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
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
      summary: 'Historical trades',
      tags: ['Stock v3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3HistoricalFeedSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String,
          start: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          sort: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort data in ascending or descending order.' })
            .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
