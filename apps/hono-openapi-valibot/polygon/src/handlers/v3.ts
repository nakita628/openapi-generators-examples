import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const v3Handler = new Hono()
  .get(
    '/v3/quotes/:fxTicker',
    describeRoute({
      description: 'Get BBO quotes for a ticker symbol in a given time range.',
      operationId: 'QuotesFx',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v3/quotes/C:EUR-USD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: [
                  {
                    ask_exchange: 48,
                    ask_price: 1.18565,
                    bid_exchange: 48,
                    bid_price: 1.18558,
                    participant_timestamp: 1625097600000000000,
                  },
                  {
                    ask_exchange: 48,
                    ask_price: 1.18565,
                    bid_exchange: 48,
                    bid_price: 1.18559,
                    participant_timestamp: 1625097600000000000,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.optional(
                    v.pipe(v.string(), v.description('A request id assigned by the server.')),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          ask_exchange: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The ask exchange ID'),
                            ),
                          ),
                          ask_price: v.optional(
                            v.pipe(v.number(), v.description('The ask price.')),
                          ),
                          bid_exchange: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The bid exchange ID'),
                            ),
                          ),
                          bid_price: v.optional(
                            v.pipe(v.number(), v.description('The bid price.')),
                          ),
                          participant_timestamp: v.pipe(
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
                            v.description(
                              'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
                            ),
                          ),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,bid_exchange,bid_price,participant_timestamp\n48,,1.18565,,48,,1.18558,,1625097600000000000\n48,,1.18565,,48,,1.18559,,1625097600000000000\n',
              schema: resolver(v.string()),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes (BBO)',
      tags: ['fx:quotes'],
    }),
    validator('param', v.object({ fxTicker: v.string() })),
    validator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/quotes/:optionsTicker',
    describeRoute({
      description: 'Get quotes for an options ticker symbol in a given time range.',
      operationId: 'QuotesOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v3/quotes/O:SPY241220P00720000?cursor=YXA9NzY5Nzg0NzAxJmFzPSZsaW1pdD0xMCZvcmRlcj1kZXNjJnNvcnQ9dGltZXN0YW1wJnRpbWVzdGFtcC5sdGU9MjAyMi0wMi0xN1QxNyUzQTI1JTNBMTMuMDA5MzU2MDMyWg',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: [
                  {
                    ask_exchange: 323,
                    ask_price: 282,
                    ask_size: 10,
                    bid_exchange: 316,
                    bid_price: 277.5,
                    bid_size: 1,
                    sequence_number: 789539218,
                    sip_timestamp: 1645119125346243600,
                  },
                  {
                    ask_exchange: 301,
                    ask_price: 282,
                    ask_size: 1,
                    bid_exchange: 323,
                    bid_price: 277.5,
                    bid_size: 10,
                    sequence_number: 788994206,
                    sip_timestamp: 1645119118474271000,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.optional(
                    v.pipe(v.string(), v.description('A request id assigned by the server.')),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          ask_exchange: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The ask exchange ID'),
                            ),
                          ),
                          ask_price: v.optional(
                            v.pipe(v.number(), v.description('The ask price.')),
                          ),
                          ask_size: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
                              ),
                            ),
                          ),
                          bid_exchange: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The bid exchange ID'),
                            ),
                          ),
                          bid_price: v.optional(
                            v.pipe(v.number(), v.description('The bid price.')),
                          ),
                          bid_size: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
                              ),
                            ),
                          ),
                          sequence_number: v.pipe(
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
                            v.description(
                              'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                            ),
                          ),
                          sip_timestamp: v.pipe(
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
                            v.description(
                              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                            ),
                          ),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,ask_size,bid_exchange,bid_price,bid_size,sequence_number,sip_timestamp\n323,282,10,316,277.5,1,789539218,1645119125346243600\n301,282,1,323,277.5,10,788994206,1645119118474271000\n',
              schema: resolver(v.string()),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes',
      tags: ['options:quotes'],
    }),
    validator('param', v.object({ optionsTicker: v.string() })),
    validator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/quotes/:stockTicker',
    describeRoute({
      description: 'Get NBBO quotes for a ticker symbol in a given time range.',
      operationId: 'Quotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v3/quotes/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: [
                  {
                    ask_exchange: 0,
                    ask_price: 0,
                    ask_size: 0,
                    bid_exchange: 11,
                    bid_price: 102.7,
                    bid_size: 60,
                    conditions: [1],
                    participant_timestamp: 1517562000065321200,
                    sequence_number: 2060,
                    sip_timestamp: 1517562000065700400,
                    tape: 3,
                  },
                  {
                    ask_exchange: 0,
                    ask_price: 0,
                    ask_size: 0,
                    bid_exchange: 11,
                    bid_price: 170,
                    bid_size: 2,
                    conditions: [1],
                    participant_timestamp: 1517562000065408300,
                    sequence_number: 2061,
                    sip_timestamp: 1517562000065791500,
                    tape: 3,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.optional(
                    v.pipe(v.string(), v.description('A request id assigned by the server.')),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          ask_exchange: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The ask exchange ID'),
                            ),
                          ),
                          ask_price: v.optional(
                            v.pipe(v.number(), v.description('The ask price.')),
                          ),
                          ask_size: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                              ),
                            ),
                          ),
                          bid_exchange: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The bid exchange ID'),
                            ),
                          ),
                          bid_price: v.optional(
                            v.pipe(v.number(), v.description('The bid price.')),
                          ),
                          bid_size: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                              ),
                            ),
                          ),
                          conditions: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  v.description('The condition code.'),
                                ),
                              ),
                              v.description(
                                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                              ),
                            ),
                          ),
                          indicators: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  v.description('The indicator code.'),
                                ),
                              ),
                              v.description(
                                'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
                              ),
                            ),
                          ),
                          participant_timestamp: v.pipe(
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
                            v.description(
                              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                            ),
                          ),
                          sequence_number: v.pipe(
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
                            v.description(
                              'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
                            ),
                          ),
                          sip_timestamp: v.pipe(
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
                            v.description(
                              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                            ),
                          ),
                          tape: v.optional(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                              ),
                            ),
                          ),
                          trf_timestamp: v.optional(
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
                              v.description(
                                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
                              ),
                            ),
                          ),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,ask_size,bid_exchange,bid_price,bid_size,conditions,participant_timestamp,sequence_number,sip_timestamp,tape\n0,0,0,11,102.7,60,1,1517562000065321216,2060,1517562000065700260,3\n0,0,0,11,170,2,1,1517562000065408256,2061,1517562000065791515,3\n',
              schema: resolver(v.string()),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes (NBBO)',
      tags: ['stocks:quotes'],
    }),
    validator('param', v.object({ stockTicker: v.string() })),
    validator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/conditions',
    describeRoute({
      description: 'List all conditions that Massive uses.',
      operationId: 'ListConditions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                      v.metadata({ examples: [1] }),
                    ),
                    next_url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'If present, this value can be used to fetch the next page of data.',
                        ),
                      ),
                    ),
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request ID assigned by the server.'),
                      v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                    ),
                    results: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            abbreviation: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('A commonly-used abbreviation for this condition.'),
                              ),
                            ),
                            asset_class: v.pipe(
                              v.picklist(['stocks', 'options', 'crypto', 'fx']),
                              v.description(
                                'An identifier for a group of similar financial instruments.',
                              ),
                              v.metadata({ examples: ['stocks'] }),
                            ),
                            data_types: v.pipe(
                              v.array(
                                v.pipe(
                                  v.picklist(['trade', 'bbo', 'nbbo']),
                                  v.description(
                                    'The type of financial data represented by a data model.',
                                  ),
                                ),
                              ),
                              v.description('Data types that this condition applies to.'),
                            ),
                            description: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'A short description of the semantics of this condition.',
                                ),
                              ),
                            ),
                            exchange: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                                ),
                              ),
                            ),
                            id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'An identifier used by Massive for this condition. Unique per data type.',
                              ),
                            ),
                            legacy: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description(
                                  "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                                ),
                              ),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('The name of this condition.'),
                              v.metadata({ examples: ['Acquisition'] }),
                            ),
                            sip_mapping: v.pipe(
                              v.partial(
                                v.object({
                                  CTA: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Condition code from the Consolidated Tape Association (CTA).',
                                    ),
                                  ),
                                  OPRA: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Condition code from the Options Price Reporting Authority (OPRA).',
                                    ),
                                  ),
                                  UTP: v.pipe(
                                    v.string(),
                                    v.description('Condition code from UTP Plan (UTP).'),
                                  ),
                                }),
                              ),
                              v.description(
                                'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'sale_condition',
                                'quote_condition',
                                'sip_generated_flag',
                                'financial_status_indicator',
                                'short_sale_restriction_indicator',
                                'settlement_condition',
                                'market_condition',
                                'trade_thru_exempt',
                              ]),
                              v.description(
                                'An identifier for a collection of related conditions.',
                              ),
                            ),
                            update_rules: v.optional(
                              v.pipe(
                                v.object({
                                  consolidated: v.pipe(
                                    v.object({
                                      updates_high_low: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Whether or not trades with this condition update the high/low.',
                                        ),
                                      ),
                                      updates_open_close: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Whether or not trades with this condition update the open/close.',
                                        ),
                                      ),
                                      updates_volume: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Whether or not trades with this condition update the volume.',
                                        ),
                                      ),
                                    }),
                                    v.description(
                                      'Describes aggregation rules on a consolidated (all exchanges) basis.',
                                    ),
                                  ),
                                  market_center: v.pipe(
                                    v.object({
                                      updates_high_low: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Whether or not trades with this condition update the high/low.',
                                        ),
                                      ),
                                      updates_open_close: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Whether or not trades with this condition update the open/close.',
                                        ),
                                      ),
                                      updates_volume: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Whether or not trades with this condition update the volume.',
                                        ),
                                      ),
                                    }),
                                    v.description(
                                      'Describes aggregation rules on a per-market-center basis.',
                                    ),
                                  ),
                                }),
                                v.description('A list of aggregation rules.'),
                              ),
                            ),
                          }),
                          v.description(
                            'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                          ),
                        ),
                      ),
                      v.description('An array of conditions that match your query.'),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description("The status of this request's response."),
                      v.metadata({ examples: ['OK'] }),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        count: 1,
                        request_id: '31d59dda-80e5-4721-8496-d0d32a654afe',
                        results: [
                          {
                            asset_class: 'stocks',
                            data_types: ['trade'],
                            id: 2,
                            name: 'Average Price Trade',
                            sip_mapping: { CTA: 'B', UTP: 'W' },
                            type: 'condition',
                            update_rules: {
                              consolidated: {
                                updates_high_low: false,
                                updates_open_close: false,
                                updates_volume: true,
                              },
                              market_center: {
                                updates_high_low: false,
                                updates_open_close: false,
                                updates_volume: true,
                              },
                            },
                          },
                        ],
                        status: 'OK',
                      },
                    ],
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'id,type,abbreviation,name,description,asset_class,sip_mapping,exchange,consolidated_updates_high_low,consolidated_updates_open_close,consolidated_updates_volume,market_center_updates_high_low,market_center_updates_open_close,market_center_updates_volume,data_types,legacy\n0,regular,,Regular Trade,,crypto,null,0,,,,,,,trade,false\n1,buy_or_sell_side,,Sell Side,The asset was sold at the prevailing best bid price on an exchange.,crypto,null,0,,,,,,,trade,false\n2,buy_or_sell_side,,Buy Side,The asset was bought at the prevailing best ask price on an exchange.,crypto,null,0,,,,,,,trade,false\n',
              schema: resolver(v.string()),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of results for this request.'),
                    v.metadata({ examples: [1] }),
                  ),
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request ID assigned by the server.'),
                    v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                  ),
                  results: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          abbreviation: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('A commonly-used abbreviation for this condition.'),
                            ),
                          ),
                          asset_class: v.pipe(
                            v.picklist(['stocks', 'options', 'crypto', 'fx']),
                            v.description(
                              'An identifier for a group of similar financial instruments.',
                            ),
                            v.metadata({ examples: ['stocks'] }),
                          ),
                          data_types: v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist(['trade', 'bbo', 'nbbo']),
                                v.description(
                                  'The type of financial data represented by a data model.',
                                ),
                              ),
                            ),
                            v.description('Data types that this condition applies to.'),
                          ),
                          description: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A short description of the semantics of this condition.',
                              ),
                            ),
                          ),
                          exchange: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                              ),
                            ),
                          ),
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'An identifier used by Massive for this condition. Unique per data type.',
                            ),
                          ),
                          legacy: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                              ),
                            ),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('The name of this condition.'),
                            v.metadata({ examples: ['Acquisition'] }),
                          ),
                          sip_mapping: v.pipe(
                            v.partial(
                              v.object({
                                CTA: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Condition code from the Consolidated Tape Association (CTA).',
                                  ),
                                ),
                                OPRA: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Condition code from the Options Price Reporting Authority (OPRA).',
                                  ),
                                ),
                                UTP: v.pipe(
                                  v.string(),
                                  v.description('Condition code from UTP Plan (UTP).'),
                                ),
                              }),
                            ),
                            v.description(
                              'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist([
                              'sale_condition',
                              'quote_condition',
                              'sip_generated_flag',
                              'financial_status_indicator',
                              'short_sale_restriction_indicator',
                              'settlement_condition',
                              'market_condition',
                              'trade_thru_exempt',
                            ]),
                            v.description('An identifier for a collection of related conditions.'),
                          ),
                          update_rules: v.optional(
                            v.pipe(
                              v.object({
                                consolidated: v.pipe(
                                  v.object({
                                    updates_high_low: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the high/low.',
                                      ),
                                    ),
                                    updates_open_close: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the open/close.',
                                      ),
                                    ),
                                    updates_volume: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the volume.',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Describes aggregation rules on a consolidated (all exchanges) basis.',
                                  ),
                                ),
                                market_center: v.pipe(
                                  v.object({
                                    updates_high_low: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the high/low.',
                                      ),
                                    ),
                                    updates_open_close: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the open/close.',
                                      ),
                                    ),
                                    updates_volume: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the volume.',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Describes aggregation rules on a per-market-center basis.',
                                  ),
                                ),
                              }),
                              v.description('A list of aggregation rules.'),
                            ),
                          ),
                        }),
                        v.description(
                          'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                        ),
                      ),
                    ),
                    v.description('An array of conditions that match your query.'),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                    v.metadata({ examples: ['OK'] }),
                  ),
                }),
              ),
            },
          },
          description: 'a query parameter was malformed',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of results for this request.'),
                    v.metadata({ examples: [1] }),
                  ),
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request ID assigned by the server.'),
                    v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                  ),
                  results: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          abbreviation: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('A commonly-used abbreviation for this condition.'),
                            ),
                          ),
                          asset_class: v.pipe(
                            v.picklist(['stocks', 'options', 'crypto', 'fx']),
                            v.description(
                              'An identifier for a group of similar financial instruments.',
                            ),
                            v.metadata({ examples: ['stocks'] }),
                          ),
                          data_types: v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist(['trade', 'bbo', 'nbbo']),
                                v.description(
                                  'The type of financial data represented by a data model.',
                                ),
                              ),
                            ),
                            v.description('Data types that this condition applies to.'),
                          ),
                          description: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A short description of the semantics of this condition.',
                              ),
                            ),
                          ),
                          exchange: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                              ),
                            ),
                          ),
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'An identifier used by Massive for this condition. Unique per data type.',
                            ),
                          ),
                          legacy: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                              ),
                            ),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('The name of this condition.'),
                            v.metadata({ examples: ['Acquisition'] }),
                          ),
                          sip_mapping: v.pipe(
                            v.partial(
                              v.object({
                                CTA: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Condition code from the Consolidated Tape Association (CTA).',
                                  ),
                                ),
                                OPRA: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Condition code from the Options Price Reporting Authority (OPRA).',
                                  ),
                                ),
                                UTP: v.pipe(
                                  v.string(),
                                  v.description('Condition code from UTP Plan (UTP).'),
                                ),
                              }),
                            ),
                            v.description(
                              'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist([
                              'sale_condition',
                              'quote_condition',
                              'sip_generated_flag',
                              'financial_status_indicator',
                              'short_sale_restriction_indicator',
                              'settlement_condition',
                              'market_condition',
                              'trade_thru_exempt',
                            ]),
                            v.description('An identifier for a collection of related conditions.'),
                          ),
                          update_rules: v.optional(
                            v.pipe(
                              v.object({
                                consolidated: v.pipe(
                                  v.object({
                                    updates_high_low: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the high/low.',
                                      ),
                                    ),
                                    updates_open_close: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the open/close.',
                                      ),
                                    ),
                                    updates_volume: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the volume.',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Describes aggregation rules on a consolidated (all exchanges) basis.',
                                  ),
                                ),
                                market_center: v.pipe(
                                  v.object({
                                    updates_high_low: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the high/low.',
                                      ),
                                    ),
                                    updates_open_close: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the open/close.',
                                      ),
                                    ),
                                    updates_volume: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether or not trades with this condition update the volume.',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Describes aggregation rules on a per-market-center basis.',
                                  ),
                                ),
                              }),
                              v.description('A list of aggregation rules.'),
                            ),
                          ),
                        }),
                        v.description(
                          'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                        ),
                      ),
                    ),
                    v.description('An array of conditions that match your query.'),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                    v.metadata({ examples: ['OK'] }),
                  ),
                }),
              ),
            },
          },
          description: 'an unknown error occurred',
        },
      },
      summary: 'Conditions',
      tags: ['reference:conditions'],
    }),
    validator(
      'query',
      v.object({
        asset_class: v.optional(
          v.pipe(
            v.picklist(['stocks', 'options', 'crypto', 'fx']),
            v.description('An identifier for a group of similar financial instruments.'),
            v.metadata({ examples: ['stocks'] }),
          ),
        ),
        data_type: v.optional(
          v.pipe(
            v.picklist(['trade', 'bbo', 'nbbo']),
            v.description('The type of financial data represented by a data model.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'An identifier used by Massive for this condition. Unique per data type.',
            ),
          ),
        ),
        sip: v.optional(
          v.pipe(v.picklist(['CTA', 'UTP', 'OPRA']), v.description('One of the SIPs.')),
        ),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist(['asset_class', 'id', 'type', 'name', 'data_types', 'legacy']),
            'asset_class',
          ),
          v.metadata({ examples: ['asset_class'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/dividends',
    describeRoute({
      description:
        'Get a list of historical cash dividends, including the ticker symbol,\ndeclaration date, ex-dividend date, record date, pay date, frequency,\nand amount.',
      operationId: 'ListDividends',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    next_url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'If present, this value can be used to fetch the next page of data.',
                        ),
                      ),
                    ),
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request id assigned by the server.'),
                    ),
                    results: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            cash_amount: v.pipe(
                              v.number(),
                              v.description('The cash amount of the dividend per share owned.'),
                            ),
                            currency: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('The currency in which the dividend is paid.'),
                              ),
                            ),
                            declaration_date: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('The date that the dividend was announced.'),
                              ),
                            ),
                            dividend_type: v.pipe(
                              v.picklist(['CD', 'SC', 'LT', 'ST']),
                              v.description(
                                'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
                              ),
                            ),
                            ex_dividend_date: v.pipe(
                              v.string(),
                              v.description(
                                'The date that the stock first trades without the dividend, determined by the exchange.',
                              ),
                            ),
                            frequency: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
                              ),
                            ),
                            id: v.pipe(
                              v.string(),
                              v.description('The unique identifier of the dividend.'),
                            ),
                            pay_date: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('The date that the dividend is paid out.'),
                              ),
                            ),
                            record_date: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'The date that the stock must be held to receive the dividend, set by the company.',
                                ),
                              ),
                            ),
                            ticker: v.pipe(
                              v.string(),
                              v.description('The ticker symbol of the dividend.'),
                            ),
                          }),
                        ),
                        v.description('An array of results containing the requested data.'),
                      ),
                    ),
                    status: v.optional(
                      v.pipe(v.string(), v.description("The status of this request's response.")),
                    ),
                  }),
                  v.description('A list of dividends.'),
                  v.metadata({
                    examples: [
                      {
                        next_url:
                          'https://api.polygon.io/v3/reference/dividends/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                        request_id: '6a7e466379af0a71039d60cc78e72282',
                        results: [
                          {
                            cash_amount: 0.22,
                            declaration_date: '2021-10-28',
                            dividend_type: 'CD',
                            ex_dividend_date: '2021-11-05',
                            frequency: 4,
                            id: 'E8e3c4f794613e9205e2f178a36c53fcc57cdabb55e1988c87b33f9e52e221444',
                            pay_date: '2021-11-11',
                            record_date: '2021-11-08',
                            ticker: 'AAPL',
                          },
                          {
                            cash_amount: 0.22,
                            declaration_date: '2021-07-27',
                            dividend_type: 'CD',
                            ex_dividend_date: '2021-08-06',
                            frequency: 4,
                            id: 'E6436c5475706773f03490acf0b63fdb90b2c72bfeed329a6eb4afc080acd80ae',
                            pay_date: '2021-08-12',
                            record_date: '2021-08-09',
                            ticker: 'AAPL',
                          },
                        ],
                        status: 'OK',
                      },
                    ],
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'ticker,declaration_date,ex_dividend_date,record_date,pay_date,frequency,cash_amount,dividend_type\nAAPL,2021-10-28,2021-11-05,2021-11-08,2021-11-11,4,0.22,CD\nAAPL,2021-07-27,2021-08-06,2021-08-09,2021-08-12,4,0.22,CD\n',
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Dividends v3',
      tags: ['reference:dividends'],
    }),
    validator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        ex_dividend_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        record_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        declaration_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        pay_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 12, 24, 52] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(4),
              v.literal(12),
              v.literal(24),
              v.literal(52),
            ]),
          ),
        ),
        cash_amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        dividend_type: v.optional(
          v.pipe(
            v.picklist(['CD', 'SC', 'LT', 'ST']),
            v.description(
              'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
            ),
          ),
        ),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ex_dividend_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'ex_dividend_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'ex_dividend_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'ex_dividend_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'record_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'record_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'record_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'record_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'declaration_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'declaration_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'declaration_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'declaration_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'pay_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'pay_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'pay_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'pay_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'cash_amount.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'cash_amount.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'cash_amount.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'cash_amount.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'ex_dividend_date',
              'pay_date',
              'declaration_date',
              'record_date',
              'cash_amount',
              'ticker',
            ]),
            'ex_dividend_date',
          ),
          v.metadata({ examples: ['ex_dividend_date'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/exchanges',
    describeRoute({
      description: 'List all exchanges that Massive knows about.',
      operationId: 'ListExchanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                      v.metadata({ examples: [1] }),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request ID assigned by the server.'),
                    v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            acronym: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('A commonly used abbreviation for this exchange.'),
                                v.metadata({ examples: ['AMEX'] }),
                              ),
                            ),
                            asset_class: v.pipe(
                              v.picklist(['stocks', 'options', 'crypto', 'fx', 'futures']),
                              v.description(
                                'An identifier for a group of similar financial instruments.',
                              ),
                              v.metadata({ examples: ['stocks'] }),
                            ),
                            id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'A unique identifier used by Massive for this exchange.',
                              ),
                              v.metadata({ examples: [1] }),
                            ),
                            locale: v.pipe(
                              v.picklist(['us', 'global']),
                              v.description('An identifier for a geographical location.'),
                              v.metadata({ examples: ['us'] }),
                            ),
                            mic: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'The Market Identifier Code of this exchange (see ISO 10383).',
                                ),
                                v.metadata({ examples: ['XASE'] }),
                              ),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Name of this exchange.'),
                              v.metadata({ examples: ['NYSE American, LLC'] }),
                            ),
                            operating_mic: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('The MIC of the entity that operates this exchange.'),
                                v.metadata({ examples: ['XNYS'] }),
                              ),
                            ),
                            participant_id: v.optional(
                              v.pipe(
                                v.string(),
                                v.description("The ID used by SIP's to represent this exchange."),
                                v.metadata({ examples: ['A'] }),
                              ),
                            ),
                            type: v.pipe(
                              v.picklist(['exchange', 'TRF', 'SIP']),
                              v.description('Represents the type of exchange.'),
                              v.metadata({ examples: ['exchange'] }),
                            ),
                            url: v.optional(
                              v.pipe(
                                v.string(),
                                v.description("A link to this exchange's website, if one exists."),
                                v.metadata({
                                  examples: ['https://www.nyse.com/markets/nyse-american'],
                                }),
                              ),
                            ),
                          }),
                          v.description('An entity that reports trades.'),
                        ),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                    v.metadata({ examples: ['OK'] }),
                  ),
                }),
              ),
            },
            'text/csv': {
              example:
                'id,type,asset_class,locale,name,acronym,mic,operating_mic,participant_id,url\n1,exchange,stocks,us,"NYSE American, LLC",AMEX,XASE,XNYS,65,https://www.nyse.com/markets/nyse-american\n2,exchange,stocks,us,"Nasdaq OMX BX, Inc.",,XBOS,XNAS,66,https://www.nasdaq.com/solutions/nasdaq-bx-stock-market\n3,exchange,stocks,us,"NYSE National, Inc.",NSX,XCIS,XNYS,67,https://www.nyse.com/markets/nyse-national\n',
              schema: resolver(v.string()),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                      v.metadata({ examples: [1] }),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request ID assigned by the server.'),
                    v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                    v.metadata({ examples: ['OK'] }),
                  ),
                }),
              ),
            },
          },
          description: 'a query parameter was malformed',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                      v.metadata({ examples: [1] }),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request ID assigned by the server.'),
                    v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                    v.metadata({ examples: ['OK'] }),
                  ),
                }),
              ),
            },
          },
          description: 'an unknown error occurred',
        },
      },
      summary: 'Exchanges',
      tags: ['reference:exchanges'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          asset_class: v.pipe(
            v.picklist(['stocks', 'options', 'crypto', 'fx', 'futures']),
            v.description('An identifier for a group of similar financial instruments.'),
            v.metadata({ examples: ['stocks'] }),
          ),
          locale: v.pipe(
            v.picklist(['us', 'global']),
            v.description('An identifier for a geographical location.'),
            v.metadata({ examples: ['us'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/options/contracts',
    describeRoute({
      description:
        'Query for historical options contracts. This provides both active and expired options contracts.',
      operationId: 'ListOptionsContracts',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '603902c0-a5a5-406f-bd08-f030f92418fa',
                results: [
                  {
                    cfi: 'OCASPS',
                    contract_type: 'call',
                    exercise_style: 'american',
                    expiration_date: '2021-11-19',
                    primary_exchange: 'BATO',
                    shares_per_contract: 100,
                    strike_price: 85,
                    ticker: 'O:AAPL211119C00085000',
                    underlying_ticker: 'AAPL',
                  },
                  {
                    additional_underlyings: [
                      { amount: 44, type: 'equity', underlying: 'VMW' },
                      { amount: 6.53, type: 'currency', underlying: 'USD' },
                    ],
                    cfi: 'OCASPS',
                    contract_type: 'call',
                    exercise_style: 'american',
                    expiration_date: '2021-11-19',
                    primary_exchange: 'BATO',
                    shares_per_contract: 100,
                    strike_price: 90,
                    ticker: 'O:AAPL211119C00090000',
                    underlying_ticker: 'AAPL',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.partial(
                  v.object({
                    next_url: v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request id assigned by the server.'),
                    ),
                    results: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              additional_underlyings: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      amount: v.pipe(
                                        v.number(),
                                        v.description(
                                          'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                                        ),
                                      ),
                                      type: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The type of the additional underlying asset, either equity or currency.',
                                        ),
                                      ),
                                      underlying: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The name of the additional underlying asset.',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description(
                                  'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                                ),
                              ),
                              cfi: v.pipe(
                                v.string(),
                                v.description(
                                  'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
                                ),
                              ),
                              company_ticker: v.pipe(
                                v.string(),
                                v.description(
                                  'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
                                ),
                              ),
                              contract_type: v.pipe(
                                v.string(),
                                v.description(
                                  'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                                ),
                              ),
                              correction: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The correction number for this option contract.'),
                              ),
                              exercise_style: v.pipe(
                                v.picklist(['american', 'european', 'bermudan']),
                                v.description(
                                  'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                                ),
                              ),
                              expiration_date: v.pipe(
                                v.string(),
                                v.description(
                                  "The contract's expiration date in YYYY-MM-DD format.",
                                ),
                              ),
                              metric: v.pipe(
                                v.string(),
                                v.description(
                                  'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
                                ),
                              ),
                              primary_exchange: v.pipe(
                                v.string(),
                                v.description(
                                  'The MIC code of the primary exchange that this contract is listed on.',
                                ),
                              ),
                              report_time: v.pipe(
                                v.picklist(['AM', 'PM']),
                                v.description(
                                  'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                                ),
                              ),
                              reporting_period: v.pipe(
                                v.string(),
                                v.description(
                                  'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
                                ),
                              ),
                              scale: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
                                ),
                              ),
                              shares_per_contract: v.pipe(
                                v.number(),
                                v.description(
                                  'The number of shares per contract for this contract.',
                                ),
                              ),
                              strike_price: v.pipe(
                                v.number(),
                                v.description('The strike price of the option contract.'),
                              ),
                              ticker: v.pipe(
                                v.string(),
                                v.description('The ticker for the option contract.'),
                              ),
                              type: v.pipe(
                                v.picklist(['standard', 'binary']),
                                v.description(
                                  'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                                ),
                              ),
                              underlying_ticker: v.pipe(
                                v.string(),
                                v.description(
                                  'The underlying ticker that the option contract relates to.',
                                ),
                              ),
                              underlying_type: v.pipe(
                                v.picklist(['kpi', 'equity']),
                                v.description(
                                  'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Contains the requested data for the specified options contract.',
                          ),
                        ),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description("The status of this request's response."),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "cfi,contract_type,exercise_style,expiration_date,primary_exchange,shares_per_contract,strike_price,ticker,underlying_ticker,additional_underlyings_json\nOCASPS,call,american,2021-11-19,BATO,100,85,O:AAPL211119C00085000,AAPL,\nOCASPS,call,american,2021-11-19,BATO,100,90,O:AAPL211119C00090000,AAPL,\"[{'type': 'equity', 'underlying': 'VMW', 'amount': 44}, {'type': 'currency', 'underlying': 'USD', 'amount': 6.53}]\"\n",
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'A list of options contracts',
        },
      },
      summary: 'Options Contracts',
      tags: ['reference:options:contracts:list'],
    }),
    validator(
      'query',
      v.object({
        underlying_ticker: v.optional(v.string()),
        ticker: v.optional(v.string()),
        contract_type: v.optional(v.picklist(['call', 'put'])),
        expiration_date: v.optional(v.string()),
        as_of: v.optional(v.string()),
        strike_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        expired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'underlying_ticker.gte': v.optional(v.string()),
        'underlying_ticker.gt': v.optional(v.string()),
        'underlying_ticker.lte': v.optional(v.string()),
        'underlying_ticker.lt': v.optional(v.string()),
        'expiration_date.gte': v.optional(v.string()),
        'expiration_date.gt': v.optional(v.string()),
        'expiration_date.lte': v.optional(v.string()),
        'expiration_date.lt': v.optional(v.string()),
        'strike_price.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist(['ticker', 'underlying_ticker', 'expiration_date', 'strike_price']),
            'ticker',
          ),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/options/contracts/:options_ticker',
    describeRoute({
      description: 'Get an options contract',
      operationId: 'GetOptionsContract',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '603902c0-a5a5-406f-bd08-f030f92418fa',
                results: {
                  additional_underlyings: [
                    { amount: 44, type: 'equity', underlying: 'VMW' },
                    { amount: 6.53, type: 'currency', underlying: 'USD' },
                  ],
                  cfi: 'OCASPS',
                  contract_type: 'call',
                  exercise_style: 'american',
                  expiration_date: '2021-11-19',
                  primary_exchange: 'BATO',
                  shares_per_contract: 100,
                  strike_price: 85,
                  ticker: 'O:AAPL211119C00085000',
                  underlying_ticker: 'AAPL',
                },
                status: 'OK',
              },
              schema: resolver(
                v.partial(
                  v.object({
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request id assigned by the server.'),
                    ),
                    results: v.pipe(
                      v.partial(
                        v.object({
                          additional_underlyings: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  amount: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                                    ),
                                  ),
                                  type: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The type of the additional underlying asset, either equity or currency.',
                                    ),
                                  ),
                                  underlying: v.pipe(
                                    v.string(),
                                    v.description('The name of the additional underlying asset.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                            ),
                          ),
                          cfi: v.pipe(
                            v.string(),
                            v.description(
                              'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
                            ),
                          ),
                          company_ticker: v.pipe(
                            v.string(),
                            v.description(
                              'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
                            ),
                          ),
                          contract_type: v.pipe(
                            v.string(),
                            v.description(
                              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                            ),
                          ),
                          correction: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The correction number for this option contract.'),
                          ),
                          exercise_style: v.pipe(
                            v.picklist(['american', 'european', 'bermudan']),
                            v.description(
                              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                            ),
                          ),
                          expiration_date: v.pipe(
                            v.string(),
                            v.description("The contract's expiration date in YYYY-MM-DD format."),
                          ),
                          metric: v.pipe(
                            v.string(),
                            v.description(
                              'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
                            ),
                          ),
                          primary_exchange: v.pipe(
                            v.string(),
                            v.description(
                              'The MIC code of the primary exchange that this contract is listed on.',
                            ),
                          ),
                          report_time: v.pipe(
                            v.picklist(['AM', 'PM']),
                            v.description(
                              'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                            ),
                          ),
                          reporting_period: v.pipe(
                            v.string(),
                            v.description(
                              'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
                            ),
                          ),
                          scale: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
                            ),
                          ),
                          shares_per_contract: v.pipe(
                            v.number(),
                            v.description('The number of shares per contract for this contract.'),
                          ),
                          strike_price: v.pipe(
                            v.number(),
                            v.description('The strike price of the option contract.'),
                          ),
                          ticker: v.pipe(
                            v.string(),
                            v.description('The ticker for the option contract.'),
                          ),
                          type: v.pipe(
                            v.picklist(['standard', 'binary']),
                            v.description(
                              'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                            ),
                          ),
                          underlying_ticker: v.pipe(
                            v.string(),
                            v.description(
                              'The underlying ticker that the option contract relates to.',
                            ),
                          ),
                          underlying_type: v.pipe(
                            v.picklist(['kpi', 'equity']),
                            v.description(
                              'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Contains the requested data for the specified options contract.',
                      ),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description("The status of this request's response."),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "cfi,contract_type,exercise_style,expiration_date,primary_exchange,shares_per_contract,strike_price,ticker,underlying_ticker,additional_underlyings_json\nOCASPS,call,american,2021-11-19,BATO,100,90,O:AAPL211119C00090000,AAPL,\"[{'type': 'equity', 'underlying': 'VMW', 'amount': 44}, {'type': 'currency', 'underlying': 'USD', 'amount': 6.53}]\"\n",
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'A specific options contract',
        },
      },
      summary: 'Options Contract',
      tags: ['reference:options:contract'],
    }),
    validator('param', v.object({ options_ticker: v.string() })),
    validator('query', v.partial(v.object({ as_of: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/splits',
    describeRoute({
      description:
        'Get a list of historical stock splits, including the ticker symbol, the execution date, and the factors of the split ratio.',
      operationId: 'ListStockSplits',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v3/splits/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: '6a7e466379af0a71039d60cc78e72282',
                results: [
                  {
                    execution_date: '2020-08-31',
                    id: 'E36416cce743c3964c5da63e1ef1626c0aece30fb47302eea5a49c0055c04e8d0',
                    split_from: 1,
                    split_to: 4,
                    ticker: 'AAPL',
                  },
                  {
                    execution_date: '2005-02-28',
                    id: 'E90a77bdf742661741ed7c8fc086415f0457c2816c45899d73aaa88bdc8ff6025',
                    split_from: 1,
                    split_to: 2,
                    ticker: 'AAPL',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.partial(
                  v.object({
                    next_url: v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request id assigned by the server.'),
                    ),
                    results: v.pipe(
                      v.array(
                        v.object({
                          execution_date: v.pipe(
                            v.string(),
                            v.description(
                              'The execution date of the stock split. On this date the stock split was applied.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description('The unique identifier for this stock split.'),
                          ),
                          split_from: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
                            ),
                          ),
                          split_to: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
                            ),
                          ),
                          ticker: v.pipe(
                            v.string(),
                            v.description('The ticker symbol of the stock split.'),
                          ),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description("The status of this request's response."),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ticker,execution_date,split_from,split_to\nAAPL,2020-08-31,1.0,4.0\nAAPL,2005-02-28,1.0,2.0\n',
              schema: resolver(v.string()),
            },
          },
          description: 'A list of stock splits.',
        },
      },
      summary: 'Stock Splits v3',
      tags: ['reference:stocks'],
    }),
    validator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        execution_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        reverse_split: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        ),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'execution_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'execution_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'execution_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'execution_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['execution_date', 'ticker']), 'execution_date'),
          v.metadata({ examples: ['execution_date'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers',
    describeRoute({
      description:
        'Query all ticker symbols which are supported by Massive. This API currently includes Stocks/Equities, Indices, Forex, and Crypto.',
      operationId: 'ListTickers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                next_url:
                  'https://api.polygon.io/v3/reference/tickers?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'e70013d92930de90e089dc8fa098888e',
                results: [
                  {
                    active: true,
                    cik: '0001090872',
                    composite_figi: 'BBG000BWQYZ5',
                    currency_name: 'usd',
                    last_updated_utc: '2021-04-25T00:00:00Z',
                    locale: 'us',
                    market: 'stocks',
                    name: 'Agilent Technologies Inc.',
                    primary_exchange: 'XNYS',
                    share_class_figi: 'BBG001SCTQY4',
                    ticker: 'A',
                    type: 'CS',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                    ),
                    next_url: v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request id assigned by the server.'),
                    ),
                    results: v.pipe(
                      v.array(
                        v.object({
                          active: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the asset is actively traded. False means the asset has been delisted.',
                              ),
                            ),
                          ),
                          base_currency_name: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The name of the currency that this asset is priced against.',
                              ),
                            ),
                          ),
                          base_currency_symbol: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The ISO 4217 code of the currency that this asset is priced against.',
                              ),
                            ),
                          ),
                          cik: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
                              ),
                            ),
                          ),
                          composite_figi: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                              ),
                            ),
                          ),
                          currency_name: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The name of the currency that this asset is traded with.',
                              ),
                            ),
                          ),
                          currency_symbol: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The ISO 4217 code of the currency that this asset is traded with.',
                              ),
                            ),
                          ),
                          delisted_utc: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('The last date that the asset was traded.'),
                            ),
                          ),
                          last_updated_utc: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('The information is accurate up to this time.'),
                            ),
                          ),
                          locale: v.pipe(
                            v.picklist(['us', 'global']),
                            v.description('The locale of the asset.'),
                          ),
                          market: v.pipe(
                            v.picklist(['stocks', 'crypto', 'fx', 'otc', 'indices']),
                            v.description('The market type of the asset.'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
                            ),
                          ),
                          primary_exchange: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The ISO code of the primary listing exchange for this asset.',
                              ),
                            ),
                          ),
                          share_class_figi: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                              ),
                            ),
                          ),
                          ticker: v.pipe(
                            v.string(),
                            v.description('The exchange symbol that this item is traded under.'),
                          ),
                          type: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
                              ),
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
                      ),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description("The status of this request's response."),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ticker,name,market,locale,primary_exchange,type,active,currency_name,cik,composite_figi,share_class_figi,last_updated_utc\nA,Agilent Technologies Inc.,stocks,us,XNYS,CS,true,usd,0001090872,BBG000BWQYZ5,BBG001SCTQY4,2021-04-25T00:00:00Z\n',
              schema: resolver(v.string()),
            },
          },
          description: 'Reference Tickers.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
      },
      summary: 'Tickers',
      tags: ['reference:tickers:list'],
    }),
    validator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        type: v.optional(
          v.picklist([
            'CS',
            'ADRC',
            'ADRP',
            'ADRR',
            'UNIT',
            'RIGHT',
            'PFD',
            'FUND',
            'SP',
            'WARRANT',
            'INDEX',
            'ETF',
            'ETN',
            'OS',
            'GDR',
            'OTHER',
            'NYRS',
            'AGEN',
            'EQLK',
            'BOND',
            'ADRW',
            'BASKET',
            'LT',
          ]),
        ),
        market: v.optional(v.picklist(['stocks', 'crypto', 'fx', 'otc', 'indices'])),
        exchange: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        search: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ examples: [100], default: 100 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'ticker',
              'name',
              'market',
              'locale',
              'primary_exchange',
              'type',
              'currency_symbol',
              'currency_name',
              'base_currency_symbol',
              'base_currency_name',
              'cik',
              'composite_figi',
              'share_class_figi',
              'last_updated_utc',
              'delisted_utc',
            ]),
            'ticker',
          ),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers/types',
    describeRoute({
      description: 'List all ticker types that Massive has.',
      operationId: 'ListTickerTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                      v.metadata({ examples: [1] }),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request ID assigned by the server.'),
                    v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            asset_class: v.pipe(
                              v.picklist(['stocks', 'options', 'crypto', 'fx', 'indices']),
                              v.description(
                                'An identifier for a group of similar financial instruments.',
                              ),
                              v.metadata({ examples: ['stocks'] }),
                            ),
                            code: v.pipe(
                              v.string(),
                              v.description('A code used by Massive to refer to this ticker type.'),
                              v.metadata({ examples: ['CS'] }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('A short description of this ticker type.'),
                              v.metadata({ examples: ['Common Stock'] }),
                            ),
                            locale: v.pipe(
                              v.picklist(['us', 'global']),
                              v.description('An identifier for a geographical location.'),
                              v.metadata({ examples: ['us'] }),
                            ),
                          }),
                          v.description(
                            'Describes the type of financial instrument represented by a ticker.',
                          ),
                        ),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                    v.metadata({ examples: ['OK'] }),
                  ),
                }),
              ),
            },
            'text/csv': {
              example:
                'code,description,asset_class,locale\nCS,Common Stock,stocks,us\nPFD,Preferred Stock,stocks,us\n',
              schema: resolver(v.string()),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                      v.metadata({ examples: [1] }),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request ID assigned by the server.'),
                    v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                    v.metadata({ examples: ['OK'] }),
                  ),
                }),
              ),
            },
          },
          description: 'a query parameter was malformed',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                      v.metadata({ examples: [1] }),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request ID assigned by the server.'),
                    v.metadata({ examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'] }),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                    v.metadata({ examples: ['OK'] }),
                  ),
                }),
              ),
            },
          },
          description: 'an unknown error occurred',
        },
      },
      summary: 'Ticker Types',
      tags: ['reference:tickers:types'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          asset_class: v.pipe(
            v.picklist(['stocks', 'options', 'crypto', 'fx', 'indices']),
            v.description('An identifier for a group of similar financial instruments.'),
            v.metadata({ examples: ['stocks'] }),
          ),
          locale: v.pipe(
            v.picklist(['us', 'global']),
            v.description('An identifier for a geographical location.'),
            v.metadata({ examples: ['us'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers/:ticker',
    describeRoute({
      description:
        'Get a single ticker supported by Massive. This response will have detailed information about the ticker and the company behind it.',
      operationId: 'GetTicker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '31d59dda-80e5-4721-8496-d0d32a654afe',
                results: {
                  active: true,
                  address: {
                    address1: 'One Apple Park Way',
                    city: 'Cupertino',
                    postal_code: '95014',
                    state: 'CA',
                  },
                  branding: {
                    icon_url:
                      'https://api.polygon.io/v1/reference/company-branding/d3d3LmFwcGxlLmNvbQ/images/2022-01-10_icon.png',
                    logo_url:
                      'https://api.polygon.io/v1/reference/company-branding/d3d3LmFwcGxlLmNvbQ/images/2022-01-10_logo.svg',
                  },
                  cik: '0000320193',
                  composite_figi: 'BBG000B9XRY4',
                  currency_name: 'usd',
                  description:
                    "Apple designs a wide variety of consumer electronic devices, including smartphones (iPhone), tablets (iPad), PCs (Mac), smartwatches (Apple Watch), AirPods, and TV boxes (Apple TV), among others. The iPhone makes up the majority of Apple's total revenue. In addition, Apple offers its customers a variety of services such as Apple Music, iCloud, Apple Care, Apple TV+, Apple Arcade, Apple Card, and Apple Pay, among others. Apple's products run internally developed software and semiconductors, and the firm is well known for its integration of hardware, software and services. Apple's products are distributed online as well as through company-owned stores and third-party retailers. The company generates roughly 40% of its revenue from the Americas, with the remainder earned internationally.",
                  homepage_url: 'https://www.apple.com',
                  list_date: '1980-12-12',
                  locale: 'us',
                  market: 'stocks',
                  market_cap: 2771126040150,
                  name: 'Apple Inc.',
                  phone_number: '(408) 996-1010',
                  primary_exchange: 'XNAS',
                  round_lot: 100,
                  share_class_figi: 'BBG001S5N8V8',
                  share_class_shares_outstanding: 16406400000,
                  sic_code: '3571',
                  sic_description: 'ELECTRONIC COMPUTERS',
                  ticker: 'AAPL',
                  ticker_root: 'AAPL',
                  total_employees: 154000,
                  type: 'CS',
                  weighted_shares_outstanding: 16334371000,
                },
                status: 'OK',
              },
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of results for this request.'),
                    ),
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request id assigned by the server.'),
                    ),
                    results: v.pipe(
                      v.object({
                        active: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether or not the asset is actively traded. False means the asset has been delisted.',
                          ),
                        ),
                        address: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                address1: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The first line of the company's headquarters address.",
                                  ),
                                ),
                                address2: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The second line of the company's headquarters address, if applicable.",
                                  ),
                                ),
                                city: v.pipe(
                                  v.string(),
                                  v.description("The city of the company's headquarters address."),
                                ),
                                postal_code: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The postal code of the company's headquarters address.",
                                  ),
                                ),
                                state: v.pipe(
                                  v.string(),
                                  v.description("The state of the company's headquarters address."),
                                ),
                              }),
                            ),
                            v.description('Company headquarters address details.'),
                          ),
                        ),
                        branding: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                icon_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
                                  ),
                                ),
                                logo_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Provides URLs aiding in visual identification.'),
                          ),
                        ),
                        cik: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
                            ),
                          ),
                        ),
                        composite_figi: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                            ),
                          ),
                        ),
                        currency_name: v.pipe(
                          v.string(),
                          v.description('The name of the currency that this asset is traded with.'),
                        ),
                        delisted_utc: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The last date that the asset was traded.'),
                          ),
                        ),
                        description: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('A description of the company and what they do/offer.'),
                          ),
                        ),
                        homepage_url: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("The URL of the company's website homepage."),
                          ),
                        ),
                        list_date: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
                            ),
                          ),
                        ),
                        locale: v.pipe(
                          v.picklist(['us', 'global']),
                          v.description('The locale of the asset.'),
                        ),
                        market: v.pipe(
                          v.picklist(['stocks', 'crypto', 'fx', 'otc', 'indices']),
                          v.description('The market type of the asset.'),
                        ),
                        market_cap: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'The most recent close price of the ticker multiplied by weighted outstanding shares.',
                            ),
                          ),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description(
                            'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
                          ),
                        ),
                        phone_number: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('The phone number for the company behind this ticker.'),
                          ),
                        ),
                        primary_exchange: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The ISO code of the primary listing exchange for this asset.',
                            ),
                          ),
                        ),
                        round_lot: v.optional(
                          v.pipe(v.number(), v.description('Round lot size of this security.')),
                        ),
                        share_class_figi: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                            ),
                          ),
                        ),
                        share_class_shares_outstanding: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'The recorded number of outstanding shares for this particular share class.',
                            ),
                          ),
                        ),
                        sic_code: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
                            ),
                          ),
                        ),
                        sic_description: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("A description of this ticker's SIC code."),
                          ),
                        ),
                        ticker: v.pipe(
                          v.string(),
                          v.description('The exchange symbol that this item is traded under.'),
                        ),
                        ticker_root: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The root of a specified ticker. For example, the root of BRK.A is BRK.',
                            ),
                          ),
                        ),
                        ticker_suffix: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
                            ),
                          ),
                        ),
                        total_employees: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('The approximate number of employees for the company.'),
                          ),
                        ),
                        type: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
                            ),
                          ),
                        ),
                        weighted_shares_outstanding: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
                            ),
                          ),
                        ),
                      }),
                      v.description('Ticker with details.'),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description("The status of this request's response."),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                "ticker,name,market,locale,primary_exchange,type,active,currency_name,cik,composite_figi,share_class_figi,share_class_shares_outstanding,weighted_shares_outstanding,round_lot,market_cap,phone_number,address1,address2,city,state,postal_code,sic_code,sic_description,ticker_root,total_employees,list_date,homepage_url,description,branding/logo_url,branding/icon_url\nAAPL,Apple Inc.,stocks,us,XNAS,CS,true,usd,0000320193,BBG000B9XRY4,BBG001S5N8V8,16406400000,16334371000,100,2771126040150,(408) 996-1010,One Apple Park Way,,Cupertino,CA,95014,3571,ELECTRONIC COMPUTERS,AAPL,154000,1980-12-12,https://www.apple.com,\"Apple designs a wide variety of consumer electronic devices, including smartphones (iPhone), tablets (iPad), PCs (Mac), smartwatches (Apple Watch), AirPods, and TV boxes (Apple TV), among others. The iPhone makes up the majority of Apple's total revenue. In addition, Apple offers its customers a variety of services such as Apple Music, iCloud, Apple Care, Apple TV+, Apple Arcade, Apple Card, and Apple Pay, among others. Apple's products run internally developed software and semiconductors, and the firm is well known for its integration of hardware, software and services. Apple's products are distributed online as well as through company-owned stores and third-party retailers. The company generates roughly 40% of its revenue from the Americas, with the remainder earned internationally.\",https://api.polygon.io/v1/reference/company-branding/d3d3LmFwcGxlLmNvbQ/images/2022-01-10_logo.svg,https://api.polygon.io/v1/reference/company-branding/d3d3LmFwcGxlLmNvbQ/images/2022-01-10_icon.png\n",
              schema: resolver(v.string()),
            },
          },
          description: 'Reference Tickers.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
      },
      summary: 'Ticker Details v3',
      tags: ['reference:tickers:get'],
    }),
    validator('param', v.object({ ticker: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot',
    describeRoute({
      description: 'Get snapshots for assets of all types',
      operationId: 'Snapshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'abc123',
                results: [
                  {
                    break_even_price: 171.075,
                    details: {
                      contract_type: 'call',
                      exercise_style: 'american',
                      expiration_date: '2022-10-14',
                      shares_per_contract: 100,
                      strike_price: 5,
                      underlying_ticker: 'NCLH',
                    },
                    fmv: 0.05,
                    fmv_last_updated: 1636573458757383400,
                    greeks: {
                      delta: 0.5520187372272933,
                      gamma: 0.00706756515659829,
                      theta: -0.018532772783847958,
                      vega: 0.7274811132998142,
                    },
                    implied_volatility: 0.3048997097864957,
                    last_quote: {
                      ask: 21.25,
                      ask_exchange: 12,
                      ask_size: 110,
                      bid: 20.9,
                      bid_exchange: 10,
                      bid_size: 172,
                      last_updated: 1636573458756383500,
                      midpoint: 21.075,
                      timeframe: 'REAL-TIME',
                    },
                    last_trade: {
                      conditions: [209],
                      exchange: 316,
                      price: 0.05,
                      sip_timestamp: 1675280958783136800,
                      size: 2,
                      timeframe: 'REAL-TIME',
                    },
                    market_status: 'closed',
                    name: 'NCLH $5 Call',
                    open_interest: 8921,
                    session: {
                      change: -0.06,
                      change_percent: -0.894,
                      close: 6.65,
                      decimal_volume: '67.0',
                      early_trading_change: -0.01,
                      early_trading_change_percent: -0.149,
                      high: 7.01,
                      late_trading_change: 0.05,
                      late_trading_change_percent: 0.752,
                      low: 5.42,
                      open: 6.7,
                      previous_close: 6.71,
                      regular_trading_change: -0.06,
                      regular_trading_change_percent: -0.894,
                      volume: 67,
                    },
                    ticker: 'O:NCLH221014C00005000',
                    type: 'options',
                    underlying_asset: {
                      change_to_break_even: 23.123999999999995,
                      last_updated: 1636573459862384600,
                      price: 147.951,
                      ticker: 'AAPL',
                      timeframe: 'REAL-TIME',
                    },
                  },
                  {
                    fmv: 0.05,
                    fmv_last_updated: 1636573458757383400,
                    last_minute: {
                      close: 412.05,
                      decimal_volume: '610.0',
                      high: 412.1,
                      low: 412.05,
                      open: 412.1,
                      transactions: 26,
                      volume: 610,
                      vwap: 412.0881,
                    },
                    last_quote: {
                      ask: 21.25,
                      ask_exchange: 300,
                      ask_size: 110,
                      bid: 20.9,
                      bid_exchange: 323,
                      bid_size: 172,
                      last_updated: 1636573458756383500,
                      timeframe: 'REAL-TIME',
                    },
                    last_trade: {
                      conditions: [209],
                      decimal_size: '2.0',
                      exchange: 316,
                      id: '4064',
                      last_updated: 1675280958783136800,
                      price: 0.05,
                      size: 2,
                      timeframe: 'REAL-TIME',
                    },
                    market_status: 'closed',
                    name: 'Apple Inc.',
                    session: {
                      change: -1.05,
                      change_percent: -4.67,
                      close: 21.4,
                      decimal_volume: '37.0',
                      early_trading_change: -0.39,
                      early_trading_change_percent: -0.07,
                      high: 22.49,
                      late_trading_change: 1.2,
                      late_trading_change_percent: 3.92,
                      low: 21.35,
                      open: 22.49,
                      previous_close: 22.45,
                      volume: 37,
                    },
                    ticker: 'AAPL',
                    type: 'stocks',
                  },
                  { error: 'NOT_FOUND', message: 'Ticker not found.', ticker: 'TSLAAPL' },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          break_even_price: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                              ),
                            ),
                          ),
                          details: v.optional(
                            v.pipe(
                              v.object({
                                contract_type: v.pipe(
                                  v.picklist(['put', 'call', 'other']),
                                  v.description(
                                    'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                                  ),
                                ),
                                exercise_style: v.pipe(
                                  v.picklist(['american', 'european', 'bermudan']),
                                  v.description(
                                    'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                                  ),
                                ),
                                expiration_date: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ),
                                  v.description(
                                    "The contract's expiration date in YYYY-MM-DD format.",
                                  ),
                                ),
                                shares_per_contract: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The number of shares per contract for this contract.',
                                  ),
                                ),
                                strike_price: v.pipe(
                                  v.number(),
                                  v.description('The strike price of the option contract.'),
                                ),
                              }),
                              v.description('The details for this contract.'),
                            ),
                          ),
                          error: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The error while looking for this ticker.'),
                            ),
                          ),
                          fmv: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                              ),
                            ),
                          ),
                          fmv_last_updated: v.optional(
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
                              v.description(
                                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                              ),
                            ),
                          ),
                          greeks: v.optional(
                            v.pipe(
                              v.object({
                                delta: v.pipe(
                                  v.number(),
                                  v.description(
                                    "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                                  ),
                                ),
                                gamma: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The change in delta per $0.01 change in the price of the underlying asset.',
                                  ),
                                ),
                                theta: v.pipe(
                                  v.number(),
                                  v.description("The change in the option's price per day."),
                                ),
                                vega: v.pipe(
                                  v.number(),
                                  v.description(
                                    "The change in the option's price per 1% increment in volatility.",
                                  ),
                                ),
                              }),
                              v.description(
                                'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                              ),
                            ),
                          ),
                          implied_volatility: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                              ),
                            ),
                          ),
                          last_minute: v.optional(
                            v.pipe(
                              v.object({
                                close: v.pipe(
                                  v.number(),
                                  v.description('The closing value for the minute aggreate.'),
                                ),
                                decimal_volume: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                                    ),
                                  ),
                                ),
                                high: v.pipe(
                                  v.number(),
                                  v.description('The highest value for the minute aggregate.'),
                                ),
                                low: v.pipe(
                                  v.number(),
                                  v.description('The lowest value for the minute aggregate.'),
                                ),
                                open: v.pipe(
                                  v.number(),
                                  v.description('The open value for the minute aggregate.'),
                                ),
                                transactions: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  v.description(
                                    'The number of transactions that took place within the minute aggregate.',
                                  ),
                                ),
                                volume: v.pipe(
                                  v.number(),
                                  v.description('The trading volume for the minute aggregate.'),
                                ),
                                vwap: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The trading volume weighted average price for the minute aggregate.',
                                  ),
                                ),
                              }),
                              v.description('The most recent minute aggregate for this stock.'),
                            ),
                          ),
                          last_quote: v.optional(
                            v.pipe(
                              v.object({
                                ask: v.pipe(v.number(), v.description('The ask price.')),
                                ask_exchange: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                    ),
                                  ),
                                ),
                                ask_size: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
                                    ),
                                  ),
                                ),
                                bid: v.pipe(v.number(), v.description('The bid price.')),
                                bid_exchange: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                    ),
                                  ),
                                ),
                                bid_size: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
                                    ),
                                  ),
                                ),
                                last_updated: v.pipe(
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
                                  v.description(
                                    'The nanosecond timestamp of when this information was updated.',
                                  ),
                                ),
                                midpoint: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description('The average of the bid and ask price.'),
                                  ),
                                ),
                                timeframe: v.pipe(
                                  v.picklist(['DELAYED', 'REAL-TIME']),
                                  v.description('The time relevance of the data.'),
                                ),
                              }),
                              v.description(
                                'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                              ),
                            ),
                          ),
                          last_trade: v.optional(
                            v.pipe(
                              v.object({
                                conditions: v.optional(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(-2147483648),
                                          v.maxValue(2147483647),
                                        ),
                                        v.description('The condition code.'),
                                      ),
                                    ),
                                    v.description(
                                      'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
                                    ),
                                  ),
                                ),
                                decimal_size: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                                    ),
                                  ),
                                ),
                                exchange: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                    ),
                                  ),
                                ),
                                id: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
                                    ),
                                  ),
                                ),
                                last_updated: v.optional(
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
                                    v.description(
                                      'The nanosecond timestamp of when this information was updated.',
                                    ),
                                  ),
                                ),
                                participant_timestamp: v.optional(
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
                                    v.description(
                                      'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                                    ),
                                  ),
                                ),
                                price: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                                  ),
                                ),
                                sip_timestamp: v.optional(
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
                                    v.description(
                                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                                    ),
                                  ),
                                ),
                                size: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  v.description('The size of a trade (also known as volume).'),
                                ),
                                timeframe: v.optional(
                                  v.pipe(
                                    v.picklist(['DELAYED', 'REAL-TIME']),
                                    v.description('The time relevance of the data.'),
                                  ),
                                ),
                              }),
                              v.description(
                                'The most recent quote for this contract. This is only returned if your current plan includes trades.',
                              ),
                            ),
                          ),
                          last_updated: v.optional(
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
                              v.description(
                                'The nanosecond timestamp of when this information was updated.',
                              ),
                            ),
                          ),
                          market_status: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
                              ),
                            ),
                          ),
                          message: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The error message while looking for this ticker.'),
                            ),
                          ),
                          name: v.optional(
                            v.pipe(v.string(), v.description('The name of this contract.')),
                          ),
                          open_interest: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The quantity of this contract held at the end of the last trading day.',
                              ),
                            ),
                          ),
                          session: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  change: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The value of the price change for the asset from the previous trading day.',
                                    ),
                                  ),
                                  change_percent: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The percent of the price change for the asset from the previous trading day.',
                                    ),
                                  ),
                                  close: v.pipe(
                                    v.number(),
                                    v.description('The closing price of the asset for the day.'),
                                  ),
                                  decimal_volume: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
                                    ),
                                  ),
                                  early_trading_change: v.pipe(
                                    v.number(),
                                    v.description(
                                      "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
                                    ),
                                  ),
                                  early_trading_change_percent: v.pipe(
                                    v.number(),
                                    v.description(
                                      "Today's early trading change as a percentage of `previous_close`.",
                                    ),
                                  ),
                                  high: v.pipe(
                                    v.number(),
                                    v.description('The highest price of the asset for the day.'),
                                  ),
                                  last_updated: v.pipe(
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
                                    v.description(
                                      "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
                                    ),
                                  ),
                                  late_trading_change: v.pipe(
                                    v.number(),
                                    v.description(
                                      "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
                                    ),
                                  ),
                                  late_trading_change_percent: v.pipe(
                                    v.number(),
                                    v.description(
                                      "Today's late trading change as a percentage of today's `close`.",
                                    ),
                                  ),
                                  low: v.pipe(
                                    v.number(),
                                    v.description('The lowest price of the asset for the day.'),
                                  ),
                                  open: v.pipe(
                                    v.number(),
                                    v.description('The open price of the asset for the day.'),
                                  ),
                                  overnight_trading_change: v.pipe(
                                    v.number(),
                                    v.description(
                                      "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
                                    ),
                                  ),
                                  overnight_trading_change_percent: v.pipe(
                                    v.number(),
                                    v.description(
                                      "Today's overnight trading change as a percentage of `previous_close`.",
                                    ),
                                  ),
                                  previous_close: v.pipe(
                                    v.number(),
                                    v.description(
                                      "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
                                    ),
                                  ),
                                  price: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The price of the most recent trade or bid price for this asset.',
                                    ),
                                  ),
                                  regular_trading_change: v.pipe(
                                    v.number(),
                                    v.description(
                                      "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
                                    ),
                                  ),
                                  regular_trading_change_percent: v.pipe(
                                    v.number(),
                                    v.description(
                                      "Today's regular trading change as a percentage of `previous_close`.",
                                    ),
                                  ),
                                  volume: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
                                    ),
                                  ),
                                  vwap: v.pipe(
                                    v.number(),
                                    v.description(
                                      "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
                              ),
                            ),
                          ),
                          ticker: v.pipe(
                            v.string(),
                            v.description('The ticker symbol for the asset.'),
                          ),
                          timeframe: v.optional(
                            v.pipe(
                              v.picklist(['DELAYED', 'REAL-TIME']),
                              v.description('The time relevance of the data.'),
                            ),
                          ),
                          type: v.optional(
                            v.pipe(
                              v.picklist(['stocks', 'options', 'fx', 'crypto', 'indices']),
                              v.description('The asset class for this ticker.'),
                            ),
                          ),
                          underlying_asset: v.optional(
                            v.pipe(
                              v.object({
                                change_to_break_even: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The change in price for the contract to break even.',
                                  ),
                                ),
                                last_updated: v.optional(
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
                                    v.description(
                                      'The nanosecond timestamp of when this information was updated.',
                                    ),
                                  ),
                                ),
                                price: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                                    ),
                                  ),
                                ),
                                ticker: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The ticker symbol for the contract's underlying asset.",
                                  ),
                                ),
                                timeframe: v.optional(
                                  v.pipe(
                                    v.picklist(['DELAYED', 'REAL-TIME']),
                                    v.description('The time relevance of the data.'),
                                  ),
                                ),
                                value: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description('The value of the underlying index.'),
                                  ),
                                ),
                              }),
                              v.description(
                                'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                              ),
                            ),
                          ),
                          value: v.optional(v.pipe(v.number(), v.description('Value of Index.'))),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
          },
          description: 'Snapshots for the ticker list',
        },
      },
      summary: 'Universal Snapshot',
    }),
    validator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        type: v.optional(v.picklist(['stocks', 'options', 'crypto', 'fx', 'indices'])),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('ticker'), 'ticker'),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/indices',
    describeRoute({
      description: 'Get a Snapshot of indices data for said tickers',
      operationId: 'IndicesSnapshot',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '6a7e466379af0a71039d60cc78e72282',
                results: [
                  {
                    last_updated: 1679597116344223500,
                    market_status: 'closed',
                    name: 'Dow Jones Industrial Average',
                    session: {
                      change: -50.01,
                      change_percent: -1.45,
                      close: 3822.39,
                      high: 3834.41,
                      low: 38217.11,
                      open: 3827.38,
                      previous_close: 3812.19,
                    },
                    ticker: 'I:DJI',
                    timeframe: 'REAL-TIME',
                    type: 'indices',
                    value: 3822.39,
                  },
                  { error: 'NOT_FOUND', message: 'Ticker not found.', ticker: 'APx' },
                  { error: 'NOT_ENTITLED', message: 'Not entitled to this ticker.', ticker: 'APy' },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          error: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The error while looking for this ticker.'),
                            ),
                          ),
                          last_updated: v.optional(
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
                              v.description(
                                'The nanosecond timestamp of when this information was updated.',
                              ),
                            ),
                          ),
                          market_status: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The market status for the market that trades this ticker.',
                              ),
                            ),
                          ),
                          message: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The error message while looking for this ticker.'),
                            ),
                          ),
                          name: v.optional(v.pipe(v.string(), v.description('Name of Index.'))),
                          session: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  change: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The value of the change for the index from the previous trading day.',
                                    ),
                                  ),
                                  change_percent: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The percent of the change for the index from the previous trading day.',
                                    ),
                                  ),
                                  close: v.pipe(
                                    v.number(),
                                    v.description('The closing value for the index of the day.'),
                                  ),
                                  high: v.pipe(
                                    v.number(),
                                    v.description('The highest value for the index of the day.'),
                                  ),
                                  low: v.pipe(
                                    v.number(),
                                    v.description('The lowest value for the index of the day.'),
                                  ),
                                  open: v.pipe(
                                    v.number(),
                                    v.description('The open value for the index of the day.'),
                                  ),
                                  previous_close: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The closing value for the index of previous trading day.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
                              ),
                            ),
                          ),
                          ticker: v.pipe(v.string(), v.description('Ticker of asset queried.')),
                          timeframe: v.optional(
                            v.pipe(
                              v.picklist(['DELAYED', 'REAL-TIME']),
                              v.description('The time relevance of the data.'),
                            ),
                          ),
                          type: v.optional(
                            v.pipe(v.literal('indices'), v.description('The indices market.')),
                          ),
                          value: v.optional(v.pipe(v.number(), v.description('Value of Index.'))),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
          },
          description: 'Snapshots for indices data of the underlying ticker',
        },
      },
      summary: 'Indices Snapshot',
      tags: ['indices:snapshot'],
    }),
    validator(
      'query',
      v.object({
        'ticker.any_of': v.optional(v.string()),
        ticker: v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('ticker'), 'ticker'),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset',
    describeRoute({
      description: 'Get the snapshot of all options contracts for an underlying ticker.',
      operationId: 'OptionsChain',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '6a7e466379af0a71039d60cc78e72282',
                results: [
                  {
                    break_even_price: 151.2,
                    day: {
                      change: 4.5,
                      change_percent: 6.76,
                      close: 120.73,
                      high: 120.81,
                      last_updated: 1605195918507251700,
                      low: 118.9,
                      open: 119.32,
                      previous_close: 119.12,
                      volume: 868,
                      vwap: 119.31,
                    },
                    details: {
                      contract_type: 'call',
                      exercise_style: 'american',
                      expiration_date: '2022-01-21',
                      shares_per_contract: 100,
                      strike_price: 150,
                      ticker: 'O:AAPL211022C000150000',
                    },
                    fmv: 0.05,
                    fmv_last_updated: 1605195918508251600,
                    greeks: { delta: 1, gamma: 0, theta: 0.00229, vega: 0 },
                    implied_volatility: 5,
                    last_quote: {
                      ask: 120.3,
                      ask_size: 4,
                      bid: 120.28,
                      bid_size: 8,
                      last_updated: 1605195918507251700,
                      midpoint: 120.29,
                      timeframe: 'REAL-TIME',
                    },
                    last_trade: {
                      conditions: [209],
                      decimal_size: '2.0',
                      exchange: 316,
                      price: 0.05,
                      sip_timestamp: 1675280958783136800,
                      size: 2,
                      timeframe: 'REAL-TIME',
                    },
                    open_interest: 1543,
                    underlying_asset: {
                      change_to_break_even: 4.2,
                      last_updated: 1605195918507251700,
                      price: 147,
                      ticker: 'AAPL',
                      timeframe: 'DELAYED',
                    },
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            break_even_price: v.pipe(
                              v.number(),
                              v.description(
                                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                              ),
                            ),
                            day: v.pipe(
                              v.object({
                                change: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The value of the price change for the contract from the previous trading day.',
                                  ),
                                ),
                                change_percent: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The percent of the price change for the contract from the previous trading day.',
                                  ),
                                ),
                                close: v.pipe(
                                  v.number(),
                                  v.description('The closing price for the contract of the day.'),
                                ),
                                high: v.pipe(
                                  v.number(),
                                  v.description('The highest price for the contract of the day.'),
                                ),
                                last_updated: v.optional(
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
                                    v.description(
                                      'The nanosecond timestamp of when this information was updated.',
                                    ),
                                  ),
                                ),
                                low: v.pipe(
                                  v.number(),
                                  v.description('The lowest price for the contract of the day.'),
                                ),
                                open: v.pipe(
                                  v.number(),
                                  v.description('The open price for the contract of the day.'),
                                ),
                                previous_close: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The closing price for the contract of previous trading day.',
                                  ),
                                ),
                                volume: v.pipe(
                                  v.number(),
                                  v.description('The trading volume for the contract of the day.'),
                                ),
                                vwap: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The trading volume weighted average price for the contract of the day.',
                                  ),
                                ),
                              }),
                              v.description('The most recent daily bar for this contract.'),
                            ),
                            details: v.pipe(
                              v.object({
                                contract_type: v.pipe(
                                  v.picklist(['put', 'call', 'other']),
                                  v.description(
                                    'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                                  ),
                                ),
                                exercise_style: v.pipe(
                                  v.picklist(['american', 'european', 'bermudan']),
                                  v.description(
                                    'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                                  ),
                                ),
                                expiration_date: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ),
                                  v.description(
                                    "The contract's expiration date in YYYY-MM-DD format.",
                                  ),
                                ),
                                shares_per_contract: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The number of shares per contract for this contract.',
                                  ),
                                ),
                                strike_price: v.pipe(
                                  v.number(),
                                  v.description('The strike price of the option contract.'),
                                ),
                                ticker: v.pipe(
                                  v.string(),
                                  v.description('The ticker symbol for the asset.'),
                                ),
                              }),
                              v.description('The details for this contract.'),
                            ),
                            fmv: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                                ),
                              ),
                            ),
                            fmv_last_updated: v.optional(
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
                                v.description(
                                  'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                                ),
                              ),
                            ),
                            greeks: v.optional(
                              v.pipe(
                                v.object({
                                  delta: v.pipe(
                                    v.number(),
                                    v.description(
                                      "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                                    ),
                                  ),
                                  gamma: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The change in delta per $0.01 change in the price of the underlying asset.',
                                    ),
                                  ),
                                  theta: v.pipe(
                                    v.number(),
                                    v.description("The change in the option's price per day."),
                                  ),
                                  vega: v.pipe(
                                    v.number(),
                                    v.description(
                                      "The change in the option's price per 1% increment in volatility.",
                                    ),
                                  ),
                                }),
                                v.description(
                                  'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                                ),
                              ),
                            ),
                            implied_volatility: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                                ),
                              ),
                            ),
                            last_quote: v.pipe(
                              v.object({
                                ask: v.pipe(v.number(), v.description('The ask price.')),
                                ask_exchange: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                    ),
                                  ),
                                ),
                                ask_size: v.pipe(v.number(), v.description('The ask size.')),
                                bid: v.pipe(v.number(), v.description('The bid price.')),
                                bid_exchange: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                    ),
                                  ),
                                ),
                                bid_size: v.pipe(v.number(), v.description('The bid size.')),
                                last_updated: v.optional(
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
                                    v.description(
                                      'The nanosecond timestamp of when this information was updated.',
                                    ),
                                  ),
                                ),
                                midpoint: v.pipe(
                                  v.number(),
                                  v.description('The average of the bid and ask price.'),
                                ),
                                timeframe: v.optional(
                                  v.pipe(
                                    v.picklist(['DELAYED', 'REAL-TIME']),
                                    v.description('The time relevance of the data.'),
                                  ),
                                ),
                              }),
                              v.description(
                                'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                              ),
                            ),
                            last_trade: v.optional(
                              v.pipe(
                                v.object({
                                  conditions: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(-2147483648),
                                            v.maxValue(2147483647),
                                          ),
                                          v.description('The condition code.'),
                                        ),
                                      ),
                                      v.description(
                                        'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                                      ),
                                    ),
                                  ),
                                  exchange: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                    ),
                                  ),
                                  price: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                                    ),
                                  ),
                                  sip_timestamp: v.pipe(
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
                                    v.description(
                                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                                    ),
                                  ),
                                  size: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                    ),
                                    v.description('The size of a trade (also known as volume).'),
                                  ),
                                  timeframe: v.optional(
                                    v.pipe(
                                      v.picklist(['DELAYED', 'REAL-TIME']),
                                      v.description('The time relevance of the data.'),
                                    ),
                                  ),
                                }),
                                v.description(
                                  'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                                ),
                              ),
                            ),
                            open_interest: v.pipe(
                              v.number(),
                              v.description(
                                'The quantity of this contract held at the end of the last trading day.',
                              ),
                            ),
                            underlying_asset: v.pipe(
                              v.object({
                                change_to_break_even: v.pipe(
                                  v.number(),
                                  v.description(
                                    'The change in price for the contract to break even.',
                                  ),
                                ),
                                last_updated: v.optional(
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
                                    v.description(
                                      'The nanosecond timestamp of when this information was updated.',
                                    ),
                                  ),
                                ),
                                price: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                                    ),
                                  ),
                                ),
                                ticker: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The ticker symbol for the contract's underlying asset.",
                                  ),
                                ),
                                timeframe: v.optional(
                                  v.pipe(
                                    v.picklist(['DELAYED', 'REAL-TIME']),
                                    v.description('The time relevance of the data.'),
                                  ),
                                ),
                                value: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description('The value of the underlying index.'),
                                  ),
                                ),
                              }),
                              v.description(
                                'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                              ),
                            ),
                          }),
                          v.description(
                            'Contains the requested snapshot data for the specified contract.',
                          ),
                        ),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
          },
          description: 'Snapshots for options contracts of the underlying ticker',
        },
      },
      summary: 'Options Chain',
      tags: ['options:snapshot'],
    }),
    validator('param', v.object({ underlyingAsset: v.string() })),
    validator(
      'query',
      v.object({
        strike_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        expiration_date: v.optional(v.string()),
        contract_type: v.optional(v.picklist(['call', 'put'])),
        'strike_price.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'expiration_date.gte': v.optional(v.string()),
        'expiration_date.gt': v.optional(v.string()),
        'expiration_date.lte': v.optional(v.string()),
        'expiration_date.lt': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['ticker', 'expiration_date', 'strike_price']), 'ticker'),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset/:optionContract',
    describeRoute({
      description: 'Get the snapshot of an option contract for a stock equity.',
      operationId: 'OptionContract',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: 'd9ff18dac69f55c218f69e4753706acd',
                results: {
                  break_even_price: 171.075,
                  day: {
                    change: -1.05,
                    change_percent: -4.67,
                    close: 21.4,
                    high: 22.49,
                    last_updated: 1636520400000000000,
                    low: 21.35,
                    open: 22.49,
                    previous_close: 22.45,
                    volume: 37,
                    vwap: 21.6741,
                  },
                  details: {
                    contract_type: 'call',
                    exercise_style: 'american',
                    expiration_date: '2023-06-16',
                    shares_per_contract: 100,
                    strike_price: 150,
                    ticker: 'O:AAPL230616C00150000',
                  },
                  fmv: 0.05,
                  fmv_last_updated: 1636573458757383400,
                  greeks: {
                    delta: 0.5520187372272933,
                    gamma: 0.00706756515659829,
                    theta: -0.018532772783847958,
                    vega: 0.7274811132998142,
                  },
                  implied_volatility: 0.3048997097864957,
                  last_quote: {
                    ask: 21.25,
                    ask_exchange: 301,
                    ask_size: 110,
                    bid: 20.9,
                    bid_exchange: 301,
                    bid_size: 172,
                    last_updated: 1636573458756383500,
                    midpoint: 21.075,
                    timeframe: 'REAL-TIME',
                  },
                  last_trade: {
                    conditions: [209],
                    exchange: 316,
                    price: 0.05,
                    sip_timestamp: 1675280958783136800,
                    size: 2,
                    timeframe: 'REAL-TIME',
                  },
                  open_interest: 8921,
                  underlying_asset: {
                    change_to_break_even: 23.123999999999995,
                    last_updated: 1636573459862384600,
                    price: 147.951,
                    ticker: 'AAPL',
                    timeframe: 'REAL-TIME',
                  },
                },
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.pipe(
                    v.string(),
                    v.description('A request id assigned by the server.'),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.object({
                        break_even_price: v.pipe(
                          v.number(),
                          v.description(
                            'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                          ),
                        ),
                        day: v.pipe(
                          v.object({
                            change: v.pipe(
                              v.number(),
                              v.description(
                                'The value of the price change for the contract from the previous trading day.',
                              ),
                            ),
                            change_percent: v.pipe(
                              v.number(),
                              v.description(
                                'The percent of the price change for the contract from the previous trading day.',
                              ),
                            ),
                            close: v.pipe(
                              v.number(),
                              v.description('The closing price for the contract of the day.'),
                            ),
                            high: v.pipe(
                              v.number(),
                              v.description('The highest price for the contract of the day.'),
                            ),
                            last_updated: v.optional(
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
                                v.description(
                                  'The nanosecond timestamp of when this information was updated.',
                                ),
                              ),
                            ),
                            low: v.pipe(
                              v.number(),
                              v.description('The lowest price for the contract of the day.'),
                            ),
                            open: v.pipe(
                              v.number(),
                              v.description('The open price for the contract of the day.'),
                            ),
                            previous_close: v.pipe(
                              v.number(),
                              v.description(
                                'The closing price for the contract of previous trading day.',
                              ),
                            ),
                            volume: v.pipe(
                              v.number(),
                              v.description('The trading volume for the contract of the day.'),
                            ),
                            vwap: v.pipe(
                              v.number(),
                              v.description(
                                'The trading volume weighted average price for the contract of the day.',
                              ),
                            ),
                          }),
                          v.description('The most recent daily bar for this contract.'),
                        ),
                        details: v.pipe(
                          v.object({
                            contract_type: v.pipe(
                              v.picklist(['put', 'call', 'other']),
                              v.description(
                                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                              ),
                            ),
                            exercise_style: v.pipe(
                              v.picklist(['american', 'european', 'bermudan']),
                              v.description(
                                'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                              ),
                            ),
                            expiration_date: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description("The contract's expiration date in YYYY-MM-DD format."),
                            ),
                            shares_per_contract: v.pipe(
                              v.number(),
                              v.description('The number of shares per contract for this contract.'),
                            ),
                            strike_price: v.pipe(
                              v.number(),
                              v.description('The strike price of the option contract.'),
                            ),
                            ticker: v.pipe(
                              v.string(),
                              v.description('The ticker symbol for the asset.'),
                            ),
                          }),
                          v.description('The details for this contract.'),
                        ),
                        fmv: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                            ),
                          ),
                        ),
                        fmv_last_updated: v.optional(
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
                            v.description(
                              'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                            ),
                          ),
                        ),
                        greeks: v.optional(
                          v.pipe(
                            v.object({
                              delta: v.pipe(
                                v.number(),
                                v.description(
                                  "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                                ),
                              ),
                              gamma: v.pipe(
                                v.number(),
                                v.description(
                                  'The change in delta per $0.01 change in the price of the underlying asset.',
                                ),
                              ),
                              theta: v.pipe(
                                v.number(),
                                v.description("The change in the option's price per day."),
                              ),
                              vega: v.pipe(
                                v.number(),
                                v.description(
                                  "The change in the option's price per 1% increment in volatility.",
                                ),
                              ),
                            }),
                            v.description(
                              'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                            ),
                          ),
                        ),
                        implied_volatility: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                            ),
                          ),
                        ),
                        last_quote: v.pipe(
                          v.object({
                            ask: v.pipe(v.number(), v.description('The ask price.')),
                            ask_exchange: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                ),
                              ),
                            ),
                            ask_size: v.pipe(v.number(), v.description('The ask size.')),
                            bid: v.pipe(v.number(), v.description('The bid price.')),
                            bid_exchange: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                ),
                              ),
                            ),
                            bid_size: v.pipe(v.number(), v.description('The bid size.')),
                            last_updated: v.optional(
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
                                v.description(
                                  'The nanosecond timestamp of when this information was updated.',
                                ),
                              ),
                            ),
                            midpoint: v.pipe(
                              v.number(),
                              v.description('The average of the bid and ask price.'),
                            ),
                            timeframe: v.optional(
                              v.pipe(
                                v.picklist(['DELAYED', 'REAL-TIME']),
                                v.description('The time relevance of the data.'),
                              ),
                            ),
                          }),
                          v.description(
                            'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                          ),
                        ),
                        last_trade: v.optional(
                          v.pipe(
                            v.object({
                              conditions: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-2147483648),
                                        v.maxValue(2147483647),
                                      ),
                                      v.description('The condition code.'),
                                    ),
                                  ),
                                  v.description(
                                    'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                                  ),
                                ),
                              ),
                              exchange: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                ),
                              ),
                              price: v.pipe(
                                v.number(),
                                v.description(
                                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                                ),
                              ),
                              sip_timestamp: v.pipe(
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
                                v.description(
                                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                                ),
                              ),
                              size: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('The size of a trade (also known as volume).'),
                              ),
                              timeframe: v.optional(
                                v.pipe(
                                  v.picklist(['DELAYED', 'REAL-TIME']),
                                  v.description('The time relevance of the data.'),
                                ),
                              ),
                            }),
                            v.description(
                              'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                            ),
                          ),
                        ),
                        open_interest: v.pipe(
                          v.number(),
                          v.description(
                            'The quantity of this contract held at the end of the last trading day.',
                          ),
                        ),
                        underlying_asset: v.pipe(
                          v.object({
                            change_to_break_even: v.pipe(
                              v.number(),
                              v.description('The change in price for the contract to break even.'),
                            ),
                            last_updated: v.optional(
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
                                v.description(
                                  'The nanosecond timestamp of when this information was updated.',
                                ),
                              ),
                            ),
                            price: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                                ),
                              ),
                            ),
                            ticker: v.pipe(
                              v.string(),
                              v.description(
                                "The ticker symbol for the contract's underlying asset.",
                              ),
                            ),
                            timeframe: v.optional(
                              v.pipe(
                                v.picklist(['DELAYED', 'REAL-TIME']),
                                v.description('The time relevance of the data.'),
                              ),
                            ),
                            value: v.optional(
                              v.pipe(
                                v.number(),
                                v.description('The value of the underlying index.'),
                              ),
                            ),
                          }),
                          v.description(
                            'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                          ),
                        ),
                      }),
                      v.description(
                        'Contains the requested snapshot data for the specified contract.',
                      ),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
            'text/csv': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'break_even_price,day_close,day_high,day_last_updated,day_low,day_open,day_previous_close,day_volume,day_vwap,day_change,day_change_percent,details_contract_type,details_exercise_style,details_expiration_date,details_shares_per_contract,details_strike_price,details_ticker,greeks_delta,greeks_gamma,greeks_theta,greeks_vega,implied_volatility,last_quote_ask,last_quote_ask_size,last_quote_bid,last_quote_bid_size,last_quote_last_updated,last_quote_midpoint,last_quote_timeframe,open_interest,underlying_asset_change_to_break_even,underlying_asset_last_updated,underlying_asset_price,underlying_asset_ticker,underlying_asset_timeframe\n0,171.075,21.4,22.49,1636520400000000000,21.35,22.49,22.45,37,21.6741,-1.05,-4.67,call,american,2023-06-16,100,150,O:AAPL230616C00150000,0.5520187372272933,0.00706756515659829,-0.018532772783847958,0.7274811132998142,0.3048997097864957,21.25,110,20.9,172,1636573458756383500,21.075,REAL-TIME,8921,23.123999999999995,1636573459862384600,147.951,AAPL,REAL-TIME\n',
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Snapshot of the option contract.',
        },
      },
      summary: 'Option Contract',
      tags: ['options:snapshot'],
    }),
    validator('param', v.object({ underlyingAsset: v.string(), optionContract: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:cryptoTicker',
    describeRoute({
      description: 'Get trades for a crypto ticker symbol in a given time range.',
      operationId: 'TradesCrypto',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v3/trades/X:BTC-USD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: [
                  {
                    conditions: [1],
                    exchange: 1,
                    id: '191450340',
                    participant_timestamp: 1625097600103000000,
                    price: 35060,
                    received_timestamp: 1625097600125000000,
                    size: 1.0434526,
                  },
                  {
                    conditions: [2],
                    exchange: 1,
                    id: '191450341',
                    participant_timestamp: 1625097600368000000,
                    price: 35059.99,
                    received_timestamp: 1625097600390000000,
                    size: 0.0058883,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.optional(
                    v.pipe(v.string(), v.description('A request id assigned by the server.')),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          conditions: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  v.description('The condition code.'),
                                ),
                              ),
                              v.description(
                                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                              ),
                            ),
                          ),
                          exchange: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                            ),
                          ),
                          id: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
                              ),
                            ),
                          ),
                          participant_timestamp: v.optional(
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
                              v.description(
                                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                              ),
                            ),
                          ),
                          price: v.pipe(
                            v.number(),
                            v.description(
                              'The price of the trade in the base currency of the crypto pair.',
                            ),
                          ),
                          received_timestamp: v.optional(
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
                              v.description(
                                'The nanosecond accuracy timestamp of when the tick was received by Massive.',
                              ),
                            ),
                          ),
                          size: v.pipe(
                            v.number(),
                            v.description('The size of a trade (also known as volume).'),
                          ),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,id,participant_timestamp,price,received_timestamp,size\n1,1,191450340,1625097600103000000,35060,1625097600125000000,1.0434526\n2,1,191450341,1625097600368000000,35059.99,1625097600390000000,0.0058883\n',
              schema: resolver(v.string()),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['crypto:trades'],
    }),
    validator('param', v.object({ cryptoTicker: v.string() })),
    validator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:optionsTicker',
    describeRoute({
      description: 'Get trades for an options ticker symbol in a given time range.',
      operationId: 'TradesOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v3/trades/O:AZO140621P00530000?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: [
                  {
                    exchange: 46,
                    participant_timestamp: 1401715883806000000,
                    price: 6.91,
                    sequence_number: 1,
                    sip_timestamp: 1401715883806000000,
                    size: 1,
                  },
                  {
                    conditions: [209],
                    exchange: 67,
                    participant_timestamp: 1401716547786000000,
                    price: 7.2,
                    sequence_number: 2,
                    sip_timestamp: 1401716547786000000,
                    size: 1,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.optional(
                    v.pipe(v.string(), v.description('A request id assigned by the server.')),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          conditions: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  v.description('The condition code.'),
                                ),
                              ),
                              v.description(
                                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                              ),
                            ),
                          ),
                          correction: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The trade correction indicator.'),
                            ),
                          ),
                          exchange: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                            ),
                          ),
                          id: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
                              ),
                            ),
                          ),
                          participant_timestamp: v.optional(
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
                              v.description(
                                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
                              ),
                            ),
                          ),
                          price: v.pipe(
                            v.number(),
                            v.description(
                              'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
                            ),
                          ),
                          sequence_number: v.optional(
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
                              v.description(
                                'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
                              ),
                            ),
                          ),
                          sip_timestamp: v.pipe(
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
                            v.description(
                              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                            ),
                          ),
                          size: v.pipe(
                            v.number(),
                            v.description('The size of a trade (also known as volume).'),
                          ),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,participant_timestamp,price,sequence_number,sip_timestamp,size\n,46,1401715883806000000,6.91,1,1401715883806000000,1\n209,67,1401716547786000000,7.2,2,1401716547786000000,1\n',
              schema: resolver(v.string()),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['options:trades'],
    }),
    validator('param', v.object({ optionsTicker: v.string() })),
    validator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:stockTicker',
    describeRoute({
      description: 'Get trades for a ticker symbol in a given time range.',
      operationId: 'Trades',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v3/trades/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: [
                  {
                    conditions: [12, 41],
                    decimal_size: '100.0',
                    exchange: 11,
                    id: '1',
                    participant_timestamp: 1517562000015577000,
                    price: 171.55,
                    sequence_number: 1063,
                    sip_timestamp: 1517562000016036600,
                    size: 100,
                    tape: 3,
                  },
                  {
                    conditions: [12, 41],
                    decimal_size: '100.0',
                    exchange: 11,
                    id: '2',
                    participant_timestamp: 1517562000015577600,
                    price: 171.55,
                    sequence_number: 1064,
                    sip_timestamp: 1517562000016038100,
                    size: 100,
                    tape: 3,
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                v.object({
                  next_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                  ),
                  request_id: v.optional(
                    v.pipe(v.string(), v.description('A request id assigned by the server.')),
                  ),
                  results: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          conditions: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  v.description('The condition code.'),
                                ),
                              ),
                              v.description(
                                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                              ),
                            ),
                          ),
                          correction: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The trade correction indicator.'),
                            ),
                          ),
                          decimal_size: v.pipe(
                            v.string(),
                            v.description(
                              'The size of the trade including the fractional component. This is represented as a decimal string.',
                            ),
                          ),
                          exchange: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
                            ),
                          ),
                          participant_timestamp: v.optional(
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
                              v.description(
                                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
                              ),
                            ),
                          ),
                          price: v.pipe(
                            v.number(),
                            v.description(
                              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                            ),
                          ),
                          sequence_number: v.pipe(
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
                            v.description(
                              'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
                            ),
                          ),
                          sip_timestamp: v.pipe(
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
                            v.description(
                              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                            ),
                          ),
                          size: v.pipe(
                            v.number(),
                            v.description('The size of a trade (also known as volume).'),
                          ),
                          tape: v.optional(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                              ),
                            ),
                          ),
                          trf_id: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The ID for the Trade Reporting Facility where the trade took place.',
                              ),
                            ),
                          ),
                          trf_timestamp: v.optional(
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
                              v.description(
                                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
                              ),
                            ),
                          ),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description("The status of this request's response."),
                  ),
                }),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,id,participant_timestamp,price,sequence_number,sip_timestamp,size,tape,decimal_size\n"12,41",11,1,1517562000015577088,171.55,1063,1517562000016036581,100,3,100.0\n"12,41",11,2,1517562000015577600,171.55,1064,1517562000016038175,100,3,100.0\n',
              schema: resolver(v.string()),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['stocks:trades'],
    }),
    validator('param', v.object({ stockTicker: v.string() })),
    validator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
