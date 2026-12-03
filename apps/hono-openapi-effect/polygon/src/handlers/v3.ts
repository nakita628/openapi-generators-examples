import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          ask_exchange: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The ask exchange ID',
                            }),
                          ),
                          ask_price: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'The ask price.' }),
                          ),
                          bid_exchange: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The bid exchange ID',
                            }),
                          ),
                          bid_price: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'The bid price.' }),
                          ),
                          participant_timestamp: Schema.Union([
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
                                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
                            }),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,bid_exchange,bid_price,participant_timestamp\n48,,1.18565,,48,,1.18558,,1625097600000000000\n48,,1.18565,,48,,1.18559,,1625097600000000000\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes (BBO)',
      tags: ['fx:quotes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('timestamp')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('timestamp')))
            .annotate({ jsonSchemaExamples: ['timestamp'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          ask_exchange: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The ask exchange ID',
                            }),
                          ),
                          ask_price: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'The ask price.' }),
                          ),
                          ask_size: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
                            }),
                          ),
                          bid_exchange: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The bid exchange ID',
                            }),
                          ),
                          bid_price: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'The bid price.' }),
                          ),
                          bid_size: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
                            }),
                          ),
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
                                'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                            }),
                          sip_timestamp: Schema.Union([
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
                                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                            }),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,ask_size,bid_exchange,bid_price,bid_size,sequence_number,sip_timestamp\n323,282,10,316,277.5,1,789539218,1645119125346243600\n301,282,1,323,277.5,10,788994206,1645119118474271000\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes',
      tags: ['options:quotes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('timestamp')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('timestamp')))
            .annotate({ jsonSchemaExamples: ['timestamp'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          ask_exchange: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The ask exchange ID',
                            }),
                          ),
                          ask_price: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'The ask price.' }),
                          ),
                          ask_size: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                            }),
                          ),
                          bid_exchange: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The bid exchange ID',
                            }),
                          ),
                          bid_price: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'The bid price.' }),
                          ),
                          bid_size: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                            }),
                          ),
                          conditions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The condition code.',
                              }),
                            ).annotate({
                              description:
                                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                            }),
                          ),
                          indicators: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The indicator code.',
                              }),
                            ).annotate({
                              description:
                                'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
                            }),
                          ),
                          participant_timestamp: Schema.Union([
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
                                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                            }),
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
                                'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
                            }),
                          sip_timestamp: Schema.Union([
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
                                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                            }),
                          tape: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt32()).annotate({
                              description:
                                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                            }),
                          ),
                          trf_timestamp: Schema.optionalKey(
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
                                  'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
                              }),
                          ),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,ask_size,bid_exchange,bid_price,bid_size,conditions,participant_timestamp,sequence_number,sip_timestamp,tape\n0,0,0,11,102.7,60,1,1517562000065321216,2060,1517562000065700260,3\n0,0,0,11,170,2,1,1517562000065408256,2061,1517562000065791515,3\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes (NBBO)',
      tags: ['stocks:quotes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('timestamp')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('timestamp')))
            .annotate({ jsonSchemaExamples: ['timestamp'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The total number of results for this request.',
                      jsonSchemaExamples: [1],
                    }),
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        abbreviation: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A commonly-used abbreviation for this condition.',
                          }),
                        ),
                        asset_class: Schema.Literals([
                          'stocks',
                          'options',
                          'crypto',
                          'fx',
                        ]).annotate({
                          description:
                            'An identifier for a group of similar financial instruments.',
                          jsonSchemaExamples: ['stocks'],
                        }),
                        data_types: Schema.Array(
                          Schema.Literals(['trade', 'bbo', 'nbbo']).annotate({
                            description: 'The type of financial data represented by a data model.',
                          }),
                        ).annotate({ description: 'Data types that this condition applies to.' }),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A short description of the semantics of this condition.',
                          }),
                        ),
                        exchange: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                          }),
                        ),
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'An identifier used by Massive for this condition. Unique per data type.',
                        }),
                        legacy: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                          }),
                        ),
                        name: Schema.String.annotate({
                          description: 'The name of this condition.',
                          jsonSchemaExamples: ['Acquisition'],
                        }),
                        sip_mapping: Schema.Struct({
                          CTA: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Condition code from the Consolidated Tape Association (CTA).',
                            }),
                          ),
                          OPRA: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Condition code from the Options Price Reporting Authority (OPRA).',
                            }),
                          ),
                          UTP: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Condition code from UTP Plan (UTP).',
                            }),
                          ),
                        }).annotate({
                          description:
                            'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                        }),
                        type: Schema.Literals([
                          'sale_condition',
                          'quote_condition',
                          'sip_generated_flag',
                          'financial_status_indicator',
                          'short_sale_restriction_indicator',
                          'settlement_condition',
                          'market_condition',
                          'trade_thru_exempt',
                        ]).annotate({
                          description: 'An identifier for a collection of related conditions.',
                        }),
                        update_rules: Schema.optionalKey(
                          Schema.Struct({
                            consolidated: Schema.Struct({
                              updates_high_low: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the high/low.',
                              }),
                              updates_open_close: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the open/close.',
                              }),
                              updates_volume: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the volume.',
                              }),
                            }).annotate({
                              description:
                                'Describes aggregation rules on a consolidated (all exchanges) basis.',
                            }),
                            market_center: Schema.Struct({
                              updates_high_low: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the high/low.',
                              }),
                              updates_open_close: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the open/close.',
                              }),
                              updates_volume: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the volume.',
                              }),
                            }).annotate({
                              description:
                                'Describes aggregation rules on a per-market-center basis.',
                            }),
                          }).annotate({ description: 'A list of aggregation rules.' }),
                        ),
                      }).annotate({
                        description:
                          'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                      }),
                    ).annotate({ description: 'An array of conditions that match your query.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }).annotate({
                    jsonSchemaExamples: [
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The total number of results for this request.',
                      jsonSchemaExamples: [1],
                    }),
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        abbreviation: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A commonly-used abbreviation for this condition.',
                          }),
                        ),
                        asset_class: Schema.Literals([
                          'stocks',
                          'options',
                          'crypto',
                          'fx',
                        ]).annotate({
                          description:
                            'An identifier for a group of similar financial instruments.',
                          jsonSchemaExamples: ['stocks'],
                        }),
                        data_types: Schema.Array(
                          Schema.Literals(['trade', 'bbo', 'nbbo']).annotate({
                            description: 'The type of financial data represented by a data model.',
                          }),
                        ).annotate({ description: 'Data types that this condition applies to.' }),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A short description of the semantics of this condition.',
                          }),
                        ),
                        exchange: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                          }),
                        ),
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'An identifier used by Massive for this condition. Unique per data type.',
                        }),
                        legacy: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                          }),
                        ),
                        name: Schema.String.annotate({
                          description: 'The name of this condition.',
                          jsonSchemaExamples: ['Acquisition'],
                        }),
                        sip_mapping: Schema.Struct({
                          CTA: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Condition code from the Consolidated Tape Association (CTA).',
                            }),
                          ),
                          OPRA: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Condition code from the Options Price Reporting Authority (OPRA).',
                            }),
                          ),
                          UTP: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Condition code from UTP Plan (UTP).',
                            }),
                          ),
                        }).annotate({
                          description:
                            'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                        }),
                        type: Schema.Literals([
                          'sale_condition',
                          'quote_condition',
                          'sip_generated_flag',
                          'financial_status_indicator',
                          'short_sale_restriction_indicator',
                          'settlement_condition',
                          'market_condition',
                          'trade_thru_exempt',
                        ]).annotate({
                          description: 'An identifier for a collection of related conditions.',
                        }),
                        update_rules: Schema.optionalKey(
                          Schema.Struct({
                            consolidated: Schema.Struct({
                              updates_high_low: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the high/low.',
                              }),
                              updates_open_close: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the open/close.',
                              }),
                              updates_volume: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the volume.',
                              }),
                            }).annotate({
                              description:
                                'Describes aggregation rules on a consolidated (all exchanges) basis.',
                            }),
                            market_center: Schema.Struct({
                              updates_high_low: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the high/low.',
                              }),
                              updates_open_close: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the open/close.',
                              }),
                              updates_volume: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the volume.',
                              }),
                            }).annotate({
                              description:
                                'Describes aggregation rules on a per-market-center basis.',
                            }),
                          }).annotate({ description: 'A list of aggregation rules.' }),
                        ),
                      }).annotate({
                        description:
                          'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                      }),
                    ).annotate({ description: 'An array of conditions that match your query.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'a query parameter was malformed',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The total number of results for this request.',
                      jsonSchemaExamples: [1],
                    }),
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        abbreviation: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A commonly-used abbreviation for this condition.',
                          }),
                        ),
                        asset_class: Schema.Literals([
                          'stocks',
                          'options',
                          'crypto',
                          'fx',
                        ]).annotate({
                          description:
                            'An identifier for a group of similar financial instruments.',
                          jsonSchemaExamples: ['stocks'],
                        }),
                        data_types: Schema.Array(
                          Schema.Literals(['trade', 'bbo', 'nbbo']).annotate({
                            description: 'The type of financial data represented by a data model.',
                          }),
                        ).annotate({ description: 'Data types that this condition applies to.' }),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A short description of the semantics of this condition.',
                          }),
                        ),
                        exchange: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                          }),
                        ),
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'An identifier used by Massive for this condition. Unique per data type.',
                        }),
                        legacy: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                          }),
                        ),
                        name: Schema.String.annotate({
                          description: 'The name of this condition.',
                          jsonSchemaExamples: ['Acquisition'],
                        }),
                        sip_mapping: Schema.Struct({
                          CTA: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Condition code from the Consolidated Tape Association (CTA).',
                            }),
                          ),
                          OPRA: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Condition code from the Options Price Reporting Authority (OPRA).',
                            }),
                          ),
                          UTP: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Condition code from UTP Plan (UTP).',
                            }),
                          ),
                        }).annotate({
                          description:
                            'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                        }),
                        type: Schema.Literals([
                          'sale_condition',
                          'quote_condition',
                          'sip_generated_flag',
                          'financial_status_indicator',
                          'short_sale_restriction_indicator',
                          'settlement_condition',
                          'market_condition',
                          'trade_thru_exempt',
                        ]).annotate({
                          description: 'An identifier for a collection of related conditions.',
                        }),
                        update_rules: Schema.optionalKey(
                          Schema.Struct({
                            consolidated: Schema.Struct({
                              updates_high_low: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the high/low.',
                              }),
                              updates_open_close: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the open/close.',
                              }),
                              updates_volume: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the volume.',
                              }),
                            }).annotate({
                              description:
                                'Describes aggregation rules on a consolidated (all exchanges) basis.',
                            }),
                            market_center: Schema.Struct({
                              updates_high_low: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the high/low.',
                              }),
                              updates_open_close: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the open/close.',
                              }),
                              updates_volume: Schema.Boolean.annotate({
                                description:
                                  'Whether or not trades with this condition update the volume.',
                              }),
                            }).annotate({
                              description:
                                'Describes aggregation rules on a per-market-center basis.',
                            }),
                          }).annotate({ description: 'A list of aggregation rules.' }),
                        ),
                      }).annotate({
                        description:
                          'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                      }),
                    ).annotate({ description: 'An array of conditions that match your query.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_class: Schema.optionalKey(
            Schema.Literals(['stocks', 'options', 'crypto', 'fx']).annotate({
              description: 'An identifier for a group of similar financial instruments.',
              jsonSchemaExamples: ['stocks'],
            }),
          ),
          data_type: Schema.optionalKey(
            Schema.Literals(['trade', 'bbo', 'nbbo']).annotate({
              description: 'The type of financial data represented by a data model.',
            }),
          ),
          id: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'An identifier used by Massive for this condition. Unique per data type.',
              }),
          ),
          sip: Schema.optionalKey(
            Schema.Literals(['CTA', 'UTP', 'OPRA']).annotate({ description: 'One of the SIPs.' }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals(['asset_class', 'id', 'type', 'name', 'data_types', 'legacy'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asset_class')))
            .annotate({ jsonSchemaExamples: ['asset_class'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          cash_amount: Schema.Number.annotate({
                            description: 'The cash amount of the dividend per share owned.',
                          }),
                          currency: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The currency in which the dividend is paid.',
                            }),
                          ),
                          declaration_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The date that the dividend was announced.',
                            }),
                          ),
                          dividend_type: Schema.Literals(['CD', 'SC', 'LT', 'ST']).annotate({
                            description:
                              'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
                          }),
                          ex_dividend_date: Schema.String.annotate({
                            description:
                              'The date that the stock first trades without the dividend, determined by the exchange.',
                          }),
                          frequency: Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
                          }),
                          id: Schema.String.annotate({
                            description: 'The unique identifier of the dividend.',
                          }),
                          pay_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The date that the dividend is paid out.',
                            }),
                          ),
                          record_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The date that the stock must be held to receive the dividend, set by the company.',
                            }),
                          ),
                          ticker: Schema.String.annotate({
                            description: 'The ticker symbol of the dividend.',
                          }),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
                    ),
                  }).annotate({
                    description: 'A list of dividends.',
                    jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          ex_dividend_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          record_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          declaration_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          pay_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          frequency: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 12, 24, 52]))),
          ),
          cash_amount: Schema.optionalKey(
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
          dividend_type: Schema.optionalKey(
            Schema.Literals(['CD', 'SC', 'LT', 'ST']).annotate({
              description:
                'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
            }),
          ),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ex_dividend_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'ex_dividend_date.gt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'ex_dividend_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'ex_dividend_date.lt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'record_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'record_date.gt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'record_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'record_date.lt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'declaration_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'declaration_date.gt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'declaration_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'declaration_date.lt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'pay_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'pay_date.gt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'pay_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'pay_date.lt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'cash_amount.gte': Schema.optionalKey(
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
          'cash_amount.gt': Schema.optionalKey(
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
          'cash_amount.lte': Schema.optionalKey(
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
          'cash_amount.lt': Schema.optionalKey(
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
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals([
            'ex_dividend_date',
            'pay_date',
            'declaration_date',
            'record_date',
            'cash_amount',
            'ticker',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ex_dividend_date')))
            .annotate({ jsonSchemaExamples: ['ex_dividend_date'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of results for this request.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          acronym: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A commonly used abbreviation for this exchange.',
                              jsonSchemaExamples: ['AMEX'],
                            }),
                          ),
                          asset_class: Schema.Literals([
                            'stocks',
                            'options',
                            'crypto',
                            'fx',
                            'futures',
                          ]).annotate({
                            description:
                              'An identifier for a group of similar financial instruments.',
                            jsonSchemaExamples: ['stocks'],
                          }),
                          id: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'A unique identifier used by Massive for this exchange.',
                            jsonSchemaExamples: [1],
                          }),
                          locale: Schema.Literals(['us', 'global']).annotate({
                            description: 'An identifier for a geographical location.',
                            jsonSchemaExamples: ['us'],
                          }),
                          mic: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The Market Identifier Code of this exchange (see ISO 10383).',
                              jsonSchemaExamples: ['XASE'],
                            }),
                          ),
                          name: Schema.String.annotate({
                            description: 'Name of this exchange.',
                            jsonSchemaExamples: ['NYSE American, LLC'],
                          }),
                          operating_mic: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The MIC of the entity that operates this exchange.',
                              jsonSchemaExamples: ['XNYS'],
                            }),
                          ),
                          participant_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "The ID used by SIP's to represent this exchange.",
                              jsonSchemaExamples: ['A'],
                            }),
                          ),
                          type: Schema.Literals(['exchange', 'TRF', 'SIP']).annotate({
                            description: 'Represents the type of exchange.',
                            jsonSchemaExamples: ['exchange'],
                          }),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "A link to this exchange's website, if one exists.",
                              jsonSchemaExamples: ['https://www.nyse.com/markets/nyse-american'],
                            }),
                          ),
                        }).annotate({ description: 'An entity that reports trades.' }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'id,type,asset_class,locale,name,acronym,mic,operating_mic,participant_id,url\n1,exchange,stocks,us,"NYSE American, LLC",AMEX,XASE,XNYS,65,https://www.nyse.com/markets/nyse-american\n2,exchange,stocks,us,"Nasdaq OMX BX, Inc.",,XBOS,XNAS,66,https://www.nasdaq.com/solutions/nasdaq-bx-stock-market\n3,exchange,stocks,us,"NYSE National, Inc.",NSX,XCIS,XNYS,67,https://www.nyse.com/markets/nyse-national\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of results for this request.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'a query parameter was malformed',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of results for this request.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_class: Schema.optionalKey(
            Schema.Literals(['stocks', 'options', 'crypto', 'fx', 'futures']).annotate({
              description: 'An identifier for a group of similar financial instruments.',
              jsonSchemaExamples: ['stocks'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.Literals(['us', 'global']).annotate({
              description: 'An identifier for a geographical location.',
              jsonSchemaExamples: ['us'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          additional_underlyings: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                amount: Schema.optionalKey(
                                  Schema.Number.annotate({
                                    description:
                                      'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                                  }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The type of the additional underlying asset, either equity or currency.',
                                  }),
                                ),
                                underlying: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The name of the additional underlying asset.',
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                            }),
                          ),
                          cfi: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
                            }),
                          ),
                          company_ticker: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
                            }),
                          ),
                          contract_type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                            }),
                          ),
                          correction: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The correction number for this option contract.',
                            }),
                          ),
                          exercise_style: Schema.optionalKey(
                            Schema.Literals(['american', 'european', 'bermudan']).annotate({
                              description:
                                'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                            }),
                          ),
                          expiration_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "The contract's expiration date in YYYY-MM-DD format.",
                            }),
                          ),
                          metric: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
                            }),
                          ),
                          primary_exchange: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The MIC code of the primary exchange that this contract is listed on.',
                            }),
                          ),
                          report_time: Schema.optionalKey(
                            Schema.Literals(['AM', 'PM']).annotate({
                              description:
                                'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                            }),
                          ),
                          reporting_period: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
                            }),
                          ),
                          scale: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
                            }),
                          ),
                          shares_per_contract: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'The number of shares per contract for this contract.',
                            }),
                          ),
                          strike_price: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'The strike price of the option contract.',
                            }),
                          ),
                          ticker: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The ticker for the option contract.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals(['standard', 'binary']).annotate({
                              description:
                                'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                            }),
                          ),
                          underlying_ticker: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The underlying ticker that the option contract relates to.',
                            }),
                          ),
                          underlying_type: Schema.optionalKey(
                            Schema.Literals(['kpi', 'equity']).annotate({
                              description:
                                'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Contains the requested data for the specified options contract.',
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          underlying_ticker: Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          contract_type: Schema.optionalKey(Schema.Literals(['call', 'put'])),
          expiration_date: Schema.optionalKey(Schema.String),
          as_of: Schema.optionalKey(Schema.String),
          strike_price: Schema.optionalKey(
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
          expired: Schema.optionalKey(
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
          'underlying_ticker.gte': Schema.optionalKey(Schema.String),
          'underlying_ticker.gt': Schema.optionalKey(Schema.String),
          'underlying_ticker.lte': Schema.optionalKey(Schema.String),
          'underlying_ticker.lt': Schema.optionalKey(Schema.String),
          'expiration_date.gte': Schema.optionalKey(Schema.String),
          'expiration_date.gt': Schema.optionalKey(Schema.String),
          'expiration_date.lte': Schema.optionalKey(Schema.String),
          'expiration_date.lt': Schema.optionalKey(Schema.String),
          'strike_price.gte': Schema.optionalKey(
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
          'strike_price.gt': Schema.optionalKey(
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
          'strike_price.lte': Schema.optionalKey(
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
          'strike_price.lt': Schema.optionalKey(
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
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals(['ticker', 'underlying_ticker', 'expiration_date', 'strike_price'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ticker')))
            .annotate({ jsonSchemaExamples: ['ticker'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Struct({
                        additional_underlyings: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The type of the additional underlying asset, either equity or currency.',
                                }),
                              ),
                              underlying: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the additional underlying asset.',
                                }),
                              ),
                            }),
                          ).annotate({
                            description:
                              'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                          }),
                        ),
                        cfi: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
                          }),
                        ),
                        company_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
                          }),
                        ),
                        contract_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                          }),
                        ),
                        correction: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The correction number for this option contract.',
                          }),
                        ),
                        exercise_style: Schema.optionalKey(
                          Schema.Literals(['american', 'european', 'bermudan']).annotate({
                            description:
                              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                          }),
                        ),
                        expiration_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The contract's expiration date in YYYY-MM-DD format.",
                          }),
                        ),
                        metric: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
                          }),
                        ),
                        primary_exchange: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The MIC code of the primary exchange that this contract is listed on.',
                          }),
                        ),
                        report_time: Schema.optionalKey(
                          Schema.Literals(['AM', 'PM']).annotate({
                            description:
                              'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                          }),
                        ),
                        reporting_period: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
                          }),
                        ),
                        scale: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
                          }),
                        ),
                        shares_per_contract: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The number of shares per contract for this contract.',
                          }),
                        ),
                        strike_price: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The strike price of the option contract.',
                          }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The ticker for the option contract.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literals(['standard', 'binary']).annotate({
                            description:
                              'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                          }),
                        ),
                        underlying_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The underlying ticker that the option contract relates to.',
                          }),
                        ),
                        underlying_type: Schema.optionalKey(
                          Schema.Literals(['kpi', 'equity']).annotate({
                            description:
                              'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Contains the requested data for the specified options contract.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ options_ticker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ as_of: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          execution_date: Schema.String.annotate({
                            description:
                              'The execution date of the stock split. On this date the stock split was applied.',
                          }),
                          id: Schema.String.annotate({
                            description: 'The unique identifier for this stock split.',
                          }),
                          split_from: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description:
                              'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
                          }),
                          split_to: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description:
                              'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
                          }),
                          ticker: Schema.String.annotate({
                            description: 'The ticker symbol of the stock split.',
                          }),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ticker,execution_date,split_from,split_to\nAAPL,2020-08-31,1.0,4.0\nAAPL,2005-02-28,1.0,2.0\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          execution_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          reverse_split: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            ),
          ),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'execution_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'execution_date.gt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'execution_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'execution_date.lt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals(['execution_date', 'ticker'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('execution_date')))
            .annotate({ jsonSchemaExamples: ['execution_date'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of results for this request.',
                      }),
                    ),
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          active: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether or not the asset is actively traded. False means the asset has been delisted.',
                            }),
                          ),
                          base_currency_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The name of the currency that this asset is priced against.',
                            }),
                          ),
                          base_currency_symbol: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The ISO 4217 code of the currency that this asset is priced against.',
                            }),
                          ),
                          cik: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
                            }),
                          ),
                          composite_figi: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                            }),
                          ),
                          currency_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The name of the currency that this asset is traded with.',
                            }),
                          ),
                          currency_symbol: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The ISO 4217 code of the currency that this asset is traded with.',
                            }),
                          ),
                          delisted_utc: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'The last date that the asset was traded.' }),
                          ),
                          last_updated_utc: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The information is accurate up to this time.',
                            }),
                          ),
                          locale: Schema.Literals(['us', 'global']).annotate({
                            description: 'The locale of the asset.',
                          }),
                          market: Schema.Literals([
                            'stocks',
                            'crypto',
                            'fx',
                            'otc',
                            'indices',
                          ]).annotate({ description: 'The market type of the asset.' }),
                          name: Schema.String.annotate({
                            description:
                              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
                          }),
                          primary_exchange: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The ISO code of the primary listing exchange for this asset.',
                            }),
                          ),
                          share_class_figi: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                            }),
                          ),
                          ticker: Schema.String.annotate({
                            description: 'The exchange symbol that this item is traded under.',
                          }),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ticker,name,market,locale,primary_exchange,type,active,currency_name,cik,composite_figi,share_class_figi,last_updated_utc\nA,Agilent Technologies Inc.,stocks,us,XNYS,CS,true,usd,0001090872,BBG000BWQYZ5,BBG001SCTQY4,2021-04-25T00:00:00Z\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals([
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
          market: Schema.optionalKey(Schema.Literals(['stocks', 'crypto', 'fx', 'otc', 'indices'])),
          exchange: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          cik: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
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
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
          sort: Schema.Literals([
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
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ticker')))
            .annotate({ jsonSchemaExamples: ['ticker'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of results for this request.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          asset_class: Schema.Literals([
                            'stocks',
                            'options',
                            'crypto',
                            'fx',
                            'indices',
                          ]).annotate({
                            description:
                              'An identifier for a group of similar financial instruments.',
                            jsonSchemaExamples: ['stocks'],
                          }),
                          code: Schema.String.annotate({
                            description: 'A code used by Massive to refer to this ticker type.',
                            jsonSchemaExamples: ['CS'],
                          }),
                          description: Schema.String.annotate({
                            description: 'A short description of this ticker type.',
                            jsonSchemaExamples: ['Common Stock'],
                          }),
                          locale: Schema.Literals(['us', 'global']).annotate({
                            description: 'An identifier for a geographical location.',
                            jsonSchemaExamples: ['us'],
                          }),
                        }).annotate({
                          description:
                            'Describes the type of financial instrument represented by a ticker.',
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'code,description,asset_class,locale\nCS,Common Stock,stocks,us\nPFD,Preferred Stock,stocks,us\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of results for this request.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'a query parameter was malformed',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of results for this request.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request ID assigned by the server.',
                      jsonSchemaExamples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                      jsonSchemaExamples: ['OK'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_class: Schema.optionalKey(
            Schema.Literals(['stocks', 'options', 'crypto', 'fx', 'indices']).annotate({
              description: 'An identifier for a group of similar financial instruments.',
              jsonSchemaExamples: ['stocks'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.Literals(['us', 'global']).annotate({
              description: 'An identifier for a geographical location.',
              jsonSchemaExamples: ['us'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of results for this request.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Struct({
                        active: Schema.Boolean.annotate({
                          description:
                            'Whether or not the asset is actively traded. False means the asset has been delisted.',
                        }),
                        address: Schema.optionalKey(
                          Schema.Struct({
                            address1: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "The first line of the company's headquarters address.",
                              }),
                            ),
                            address2: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "The second line of the company's headquarters address, if applicable.",
                              }),
                            ),
                            city: Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The city of the company's headquarters address.",
                              }),
                            ),
                            postal_code: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "The postal code of the company's headquarters address.",
                              }),
                            ),
                            state: Schema.optionalKey(
                              Schema.String.annotate({
                                description: "The state of the company's headquarters address.",
                              }),
                            ),
                          }).annotate({ description: 'Company headquarters address details.' }),
                        ),
                        branding: Schema.optionalKey(
                          Schema.Struct({
                            icon_url: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
                              }),
                            ),
                            logo_url: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
                              }),
                            ),
                          }).annotate({
                            description: 'Provides URLs aiding in visual identification.',
                          }),
                        ),
                        cik: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
                          }),
                        ),
                        composite_figi: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                          }),
                        ),
                        currency_name: Schema.String.annotate({
                          description: 'The name of the currency that this asset is traded with.',
                        }),
                        delisted_utc: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'The last date that the asset was traded.' }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A description of the company and what they do/offer.',
                          }),
                        ),
                        homepage_url: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The URL of the company's website homepage.",
                          }),
                        ),
                        list_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
                          }),
                        ),
                        locale: Schema.Literals(['us', 'global']).annotate({
                          description: 'The locale of the asset.',
                        }),
                        market: Schema.Literals([
                          'stocks',
                          'crypto',
                          'fx',
                          'otc',
                          'indices',
                        ]).annotate({ description: 'The market type of the asset.' }),
                        market_cap: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The most recent close price of the ticker multiplied by weighted outstanding shares.',
                          }),
                        ),
                        name: Schema.String.annotate({
                          description:
                            'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
                        }),
                        phone_number: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The phone number for the company behind this ticker.',
                          }),
                        ),
                        primary_exchange: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The ISO code of the primary listing exchange for this asset.',
                          }),
                        ),
                        round_lot: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Round lot size of this security.',
                          }),
                        ),
                        share_class_figi: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                          }),
                        ),
                        share_class_shares_outstanding: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The recorded number of outstanding shares for this particular share class.',
                          }),
                        ),
                        sic_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
                          }),
                        ),
                        sic_description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "A description of this ticker's SIC code.",
                          }),
                        ),
                        ticker: Schema.String.annotate({
                          description: 'The exchange symbol that this item is traded under.',
                        }),
                        ticker_root: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The root of a specified ticker. For example, the root of BRK.A is BRK.',
                          }),
                        ),
                        ticker_suffix: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
                          }),
                        ),
                        total_employees: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The approximate number of employees for the company.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
                          }),
                        ),
                        weighted_shares_outstanding: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
                          }),
                        ),
                      }).annotate({ description: 'Ticker with details.' }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                "ticker,name,market,locale,primary_exchange,type,active,currency_name,cik,composite_figi,share_class_figi,share_class_shares_outstanding,weighted_shares_outstanding,round_lot,market_cap,phone_number,address1,address2,city,state,postal_code,sic_code,sic_description,ticker_root,total_employees,list_date,homepage_url,description,branding/logo_url,branding/icon_url\nAAPL,Apple Inc.,stocks,us,XNAS,CS,true,usd,0000320193,BBG000B9XRY4,BBG001S5N8V8,16406400000,16334371000,100,2771126040150,(408) 996-1010,One Apple Park Way,,Cupertino,CA,95014,3571,ELECTRONIC COMPUTERS,AAPL,154000,1980-12-12,https://www.apple.com,\"Apple designs a wide variety of consumer electronic devices, including smartphones (iPhone), tablets (iPad), PCs (Mac), smartwatches (Apple Watch), AirPods, and TV boxes (Apple TV), among others. The iPhone makes up the majority of Apple's total revenue. In addition, Apple offers its customers a variety of services such as Apple Music, iCloud, Apple Care, Apple TV+, Apple Arcade, Apple Card, and Apple Pay, among others. Apple's products run internally developed software and semiconductors, and the firm is well known for its integration of hardware, software and services. Apple's products are distributed online as well as through company-owned stores and third-party retailers. The company generates roughly 40% of its revenue from the Americas, with the remainder earned internationally.\",https://api.polygon.io/v1/reference/company-branding/d3d3LmFwcGxlLmNvbQ/images/2022-01-10_logo.svg,https://api.polygon.io/v1/reference/company-branding/d3d3LmFwcGxlLmNvbQ/images/2022-01-10_icon.png\n",
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Reference Tickers.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
      },
      summary: 'Ticker Details v3',
      tags: ['reference:tickers:get'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          break_even_price: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                            }),
                          ),
                          details: Schema.optionalKey(
                            Schema.Struct({
                              contract_type: Schema.Literals(['put', 'call', 'other']).annotate({
                                description:
                                  'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                              }),
                              exercise_style: Schema.Literals([
                                'american',
                                'european',
                                'bermudan',
                              ]).annotate({
                                description:
                                  'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                              }),
                              expiration_date: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ).annotate({
                                description: "The contract's expiration date in YYYY-MM-DD format.",
                              }),
                              shares_per_contract: Schema.Number.annotate({
                                description: 'The number of shares per contract for this contract.',
                              }),
                              strike_price: Schema.Number.annotate({
                                description: 'The strike price of the option contract.',
                              }),
                            }).annotate({ description: 'The details for this contract.' }),
                          ),
                          error: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The error while looking for this ticker.',
                            }),
                          ),
                          fmv: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                            }),
                          ),
                          fmv_last_updated: Schema.optionalKey(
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
                                  'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                              }),
                          ),
                          greeks: Schema.optionalKey(
                            Schema.Struct({
                              delta: Schema.Number.annotate({
                                description:
                                  "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                              }),
                              gamma: Schema.Number.annotate({
                                description:
                                  'The change in delta per $0.01 change in the price of the underlying asset.',
                              }),
                              theta: Schema.Number.annotate({
                                description: "The change in the option's price per day.",
                              }),
                              vega: Schema.Number.annotate({
                                description:
                                  "The change in the option's price per 1% increment in volatility.",
                              }),
                            }).annotate({
                              description:
                                'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                            }),
                          ),
                          implied_volatility: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                            }),
                          ),
                          last_minute: Schema.optionalKey(
                            Schema.Struct({
                              close: Schema.Number.annotate({
                                description: 'The closing value for the minute aggreate.',
                              }),
                              decimal_volume: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                                }),
                              ),
                              high: Schema.Number.annotate({
                                description: 'The highest value for the minute aggregate.',
                              }),
                              low: Schema.Number.annotate({
                                description: 'The lowest value for the minute aggregate.',
                              }),
                              open: Schema.Number.annotate({
                                description: 'The open value for the minute aggregate.',
                              }),
                              transactions: Schema.Number.check(Schema.isInt32()).annotate({
                                description:
                                  'The number of transactions that took place within the minute aggregate.',
                              }),
                              volume: Schema.Number.annotate({
                                description: 'The trading volume for the minute aggregate.',
                              }),
                              vwap: Schema.Number.annotate({
                                description:
                                  'The trading volume weighted average price for the minute aggregate.',
                              }),
                            }).annotate({
                              description: 'The most recent minute aggregate for this stock.',
                            }),
                          ),
                          last_quote: Schema.optionalKey(
                            Schema.Struct({
                              ask: Schema.Number.annotate({ description: 'The ask price.' }),
                              ask_exchange: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                }),
                              ),
                              ask_size: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
                                }),
                              ),
                              bid: Schema.Number.annotate({ description: 'The bid price.' }),
                              bid_exchange: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                }),
                              ),
                              bid_size: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
                                }),
                              ),
                              last_updated: Schema.Union([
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
                                    'The nanosecond timestamp of when this information was updated.',
                                }),
                              midpoint: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The average of the bid and ask price.',
                                }),
                              ),
                              timeframe: Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                                description: 'The time relevance of the data.',
                              }),
                            }).annotate({
                              description:
                                'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                            }),
                          ),
                          last_trade: Schema.optionalKey(
                            Schema.Struct({
                              conditions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Number.check(Schema.isInt32()).annotate({
                                    description: 'The condition code.',
                                  }),
                                ).annotate({
                                  description:
                                    'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
                                }),
                              ),
                              decimal_size: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                                }),
                              ),
                              exchange: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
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
                                      'The nanosecond timestamp of when this information was updated.',
                                  }),
                              ),
                              participant_timestamp: Schema.optionalKey(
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
                                      'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                                  }),
                              ),
                              price: Schema.Number.annotate({
                                description:
                                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                              }),
                              sip_timestamp: Schema.optionalKey(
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
                                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                                  }),
                              ),
                              size: Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The size of a trade (also known as volume).',
                              }),
                              timeframe: Schema.optionalKey(
                                Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                                  description: 'The time relevance of the data.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'The most recent quote for this contract. This is only returned if your current plan includes trades.',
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
                                  'The nanosecond timestamp of when this information was updated.',
                              }),
                          ),
                          market_status: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
                            }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The error message while looking for this ticker.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The name of this contract.' }),
                          ),
                          open_interest: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The quantity of this contract held at the end of the last trading day.',
                            }),
                          ),
                          session: Schema.optionalKey(
                            Schema.Struct({
                              change: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The value of the price change for the asset from the previous trading day.',
                                }),
                              ),
                              change_percent: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The percent of the price change for the asset from the previous trading day.',
                                }),
                              ),
                              close: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The closing price of the asset for the day.',
                                }),
                              ),
                              decimal_volume: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
                                }),
                              ),
                              early_trading_change: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
                                }),
                              ),
                              early_trading_change_percent: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Today's early trading change as a percentage of `previous_close`.",
                                }),
                              ),
                              high: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The highest price of the asset for the day.',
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
                                      "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
                                  }),
                              ),
                              late_trading_change: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
                                }),
                              ),
                              late_trading_change_percent: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Today's late trading change as a percentage of today's `close`.",
                                }),
                              ),
                              low: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The lowest price of the asset for the day.',
                                }),
                              ),
                              open: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The open price of the asset for the day.',
                                }),
                              ),
                              overnight_trading_change: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
                                }),
                              ),
                              overnight_trading_change_percent: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Today's overnight trading change as a percentage of `previous_close`.",
                                }),
                              ),
                              previous_close: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
                                }),
                              ),
                              price: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The price of the most recent trade or bid price for this asset.',
                                }),
                              ),
                              regular_trading_change: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
                                }),
                              ),
                              regular_trading_change_percent: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "Today's regular trading change as a percentage of `previous_close`.",
                                }),
                              ),
                              volume: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
                                }),
                              ),
                              vwap: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
                                }),
                              ),
                            }).annotate({
                              description:
                                "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
                            }),
                          ),
                          ticker: Schema.String.annotate({
                            description: 'The ticker symbol for the asset.',
                          }),
                          timeframe: Schema.optionalKey(
                            Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                              description: 'The time relevance of the data.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'stocks',
                              'options',
                              'fx',
                              'crypto',
                              'indices',
                            ]).annotate({ description: 'The asset class for this ticker.' }),
                          ),
                          underlying_asset: Schema.optionalKey(
                            Schema.Struct({
                              change_to_break_even: Schema.Number.annotate({
                                description: 'The change in price for the contract to break even.',
                              }),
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
                                      'The nanosecond timestamp of when this information was updated.',
                                  }),
                              ),
                              price: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                                }),
                              ),
                              ticker: Schema.String.annotate({
                                description:
                                  "The ticker symbol for the contract's underlying asset.",
                              }),
                              timeframe: Schema.optionalKey(
                                Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                                  description: 'The time relevance of the data.',
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The value of the underlying index.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Value of Index.' }),
                          ),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals(['stocks', 'options', 'crypto', 'fx', 'indices']),
          ),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('ticker')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ticker')))
            .annotate({ jsonSchemaExamples: ['ticker'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          error: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The error while looking for this ticker.',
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
                                  'The nanosecond timestamp of when this information was updated.',
                              }),
                          ),
                          market_status: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The market status for the market that trades this ticker.',
                            }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The error message while looking for this ticker.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of Index.' }),
                          ),
                          session: Schema.optionalKey(
                            Schema.Struct({
                              change: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The value of the change for the index from the previous trading day.',
                                }),
                              ),
                              change_percent: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The percent of the change for the index from the previous trading day.',
                                }),
                              ),
                              close: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The closing value for the index of the day.',
                                }),
                              ),
                              high: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The highest value for the index of the day.',
                                }),
                              ),
                              low: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The lowest value for the index of the day.',
                                }),
                              ),
                              open: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The open value for the index of the day.',
                                }),
                              ),
                              previous_close: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'The closing value for the index of previous trading day.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
                            }),
                          ),
                          ticker: Schema.String.annotate({
                            description: 'Ticker of asset queried.',
                          }),
                          timeframe: Schema.optionalKey(
                            Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                              description: 'The time relevance of the data.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literal('indices').annotate({
                              description: 'The indices market.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Value of Index.' }),
                          ),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ticker.any_of': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('ticker')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ticker')))
            .annotate({ jsonSchemaExamples: ['ticker'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          break_even_price: Schema.Number.annotate({
                            description:
                              'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                          }),
                          day: Schema.Struct({
                            change: Schema.Number.annotate({
                              description:
                                'The value of the price change for the contract from the previous trading day.',
                            }),
                            change_percent: Schema.Number.annotate({
                              description:
                                'The percent of the price change for the contract from the previous trading day.',
                            }),
                            close: Schema.Number.annotate({
                              description: 'The closing price for the contract of the day.',
                            }),
                            high: Schema.Number.annotate({
                              description: 'The highest price for the contract of the day.',
                            }),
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
                                    'The nanosecond timestamp of when this information was updated.',
                                }),
                            ),
                            low: Schema.Number.annotate({
                              description: 'The lowest price for the contract of the day.',
                            }),
                            open: Schema.Number.annotate({
                              description: 'The open price for the contract of the day.',
                            }),
                            previous_close: Schema.Number.annotate({
                              description:
                                'The closing price for the contract of previous trading day.',
                            }),
                            volume: Schema.Number.annotate({
                              description: 'The trading volume for the contract of the day.',
                            }),
                            vwap: Schema.Number.annotate({
                              description:
                                'The trading volume weighted average price for the contract of the day.',
                            }),
                          }).annotate({
                            description: 'The most recent daily bar for this contract.',
                          }),
                          details: Schema.Struct({
                            contract_type: Schema.Literals(['put', 'call', 'other']).annotate({
                              description:
                                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                            }),
                            exercise_style: Schema.Literals([
                              'american',
                              'european',
                              'bermudan',
                            ]).annotate({
                              description:
                                'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                            }),
                            expiration_date: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: "The contract's expiration date in YYYY-MM-DD format.",
                            }),
                            shares_per_contract: Schema.Number.annotate({
                              description: 'The number of shares per contract for this contract.',
                            }),
                            strike_price: Schema.Number.annotate({
                              description: 'The strike price of the option contract.',
                            }),
                            ticker: Schema.String.annotate({
                              description: 'The ticker symbol for the asset.',
                            }),
                          }).annotate({ description: 'The details for this contract.' }),
                          fmv: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                            }),
                          ),
                          fmv_last_updated: Schema.optionalKey(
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
                                  'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                              }),
                          ),
                          greeks: Schema.optionalKey(
                            Schema.Struct({
                              delta: Schema.Number.annotate({
                                description:
                                  "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                              }),
                              gamma: Schema.Number.annotate({
                                description:
                                  'The change in delta per $0.01 change in the price of the underlying asset.',
                              }),
                              theta: Schema.Number.annotate({
                                description: "The change in the option's price per day.",
                              }),
                              vega: Schema.Number.annotate({
                                description:
                                  "The change in the option's price per 1% increment in volatility.",
                              }),
                            }).annotate({
                              description:
                                'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                            }),
                          ),
                          implied_volatility: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                            }),
                          ),
                          last_quote: Schema.Struct({
                            ask: Schema.Number.annotate({ description: 'The ask price.' }),
                            ask_exchange: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                              }),
                            ),
                            ask_size: Schema.Number.annotate({ description: 'The ask size.' }),
                            bid: Schema.Number.annotate({ description: 'The bid price.' }),
                            bid_exchange: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                              }),
                            ),
                            bid_size: Schema.Number.annotate({ description: 'The bid size.' }),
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
                                    'The nanosecond timestamp of when this information was updated.',
                                }),
                            ),
                            midpoint: Schema.Number.annotate({
                              description: 'The average of the bid and ask price.',
                            }),
                            timeframe: Schema.optionalKey(
                              Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                                description: 'The time relevance of the data.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                          }),
                          last_trade: Schema.optionalKey(
                            Schema.Struct({
                              conditions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Number.check(Schema.isInt32()).annotate({
                                    description: 'The condition code.',
                                  }),
                                ).annotate({
                                  description:
                                    'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                                }),
                              ),
                              exchange: Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                              }),
                              price: Schema.Number.annotate({
                                description:
                                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                              }),
                              sip_timestamp: Schema.Union([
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
                                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                                }),
                              size: Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The size of a trade (also known as volume).',
                              }),
                              timeframe: Schema.optionalKey(
                                Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                                  description: 'The time relevance of the data.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                            }),
                          ),
                          open_interest: Schema.Number.annotate({
                            description:
                              'The quantity of this contract held at the end of the last trading day.',
                          }),
                          underlying_asset: Schema.Struct({
                            change_to_break_even: Schema.Number.annotate({
                              description: 'The change in price for the contract to break even.',
                            }),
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
                                    'The nanosecond timestamp of when this information was updated.',
                                }),
                            ),
                            price: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                              }),
                            ),
                            ticker: Schema.String.annotate({
                              description: "The ticker symbol for the contract's underlying asset.",
                            }),
                            timeframe: Schema.optionalKey(
                              Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                                description: 'The time relevance of the data.',
                              }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The value of the underlying index.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                          }),
                        }).annotate({
                          description:
                            'Contains the requested snapshot data for the specified contract.',
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Snapshots for options contracts of the underlying ticker',
        },
      },
      summary: 'Options Chain',
      tags: ['options:snapshot'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ underlyingAsset: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strike_price: Schema.optionalKey(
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
          expiration_date: Schema.optionalKey(Schema.String),
          contract_type: Schema.optionalKey(Schema.Literals(['call', 'put'])),
          'strike_price.gte': Schema.optionalKey(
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
          'strike_price.gt': Schema.optionalKey(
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
          'strike_price.lte': Schema.optionalKey(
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
          'strike_price.lt': Schema.optionalKey(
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
          'expiration_date.gte': Schema.optionalKey(Schema.String),
          'expiration_date.gt': Schema.optionalKey(Schema.String),
          'expiration_date.lte': Schema.optionalKey(Schema.String),
          'expiration_date.lt': Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals(['ticker', 'expiration_date', 'strike_price'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ticker')))
            .annotate({ jsonSchemaExamples: ['ticker'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.optionalKey(
                      Schema.Struct({
                        break_even_price: Schema.Number.annotate({
                          description:
                            'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                        }),
                        day: Schema.Struct({
                          change: Schema.Number.annotate({
                            description:
                              'The value of the price change for the contract from the previous trading day.',
                          }),
                          change_percent: Schema.Number.annotate({
                            description:
                              'The percent of the price change for the contract from the previous trading day.',
                          }),
                          close: Schema.Number.annotate({
                            description: 'The closing price for the contract of the day.',
                          }),
                          high: Schema.Number.annotate({
                            description: 'The highest price for the contract of the day.',
                          }),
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
                                  'The nanosecond timestamp of when this information was updated.',
                              }),
                          ),
                          low: Schema.Number.annotate({
                            description: 'The lowest price for the contract of the day.',
                          }),
                          open: Schema.Number.annotate({
                            description: 'The open price for the contract of the day.',
                          }),
                          previous_close: Schema.Number.annotate({
                            description:
                              'The closing price for the contract of previous trading day.',
                          }),
                          volume: Schema.Number.annotate({
                            description: 'The trading volume for the contract of the day.',
                          }),
                          vwap: Schema.Number.annotate({
                            description:
                              'The trading volume weighted average price for the contract of the day.',
                          }),
                        }).annotate({
                          description: 'The most recent daily bar for this contract.',
                        }),
                        details: Schema.Struct({
                          contract_type: Schema.Literals(['put', 'call', 'other']).annotate({
                            description:
                              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                          }),
                          exercise_style: Schema.Literals([
                            'american',
                            'european',
                            'bermudan',
                          ]).annotate({
                            description:
                              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                          }),
                          expiration_date: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: "The contract's expiration date in YYYY-MM-DD format.",
                          }),
                          shares_per_contract: Schema.Number.annotate({
                            description: 'The number of shares per contract for this contract.',
                          }),
                          strike_price: Schema.Number.annotate({
                            description: 'The strike price of the option contract.',
                          }),
                          ticker: Schema.String.annotate({
                            description: 'The ticker symbol for the asset.',
                          }),
                        }).annotate({ description: 'The details for this contract.' }),
                        fmv: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                          }),
                        ),
                        fmv_last_updated: Schema.optionalKey(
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
                                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                            }),
                        ),
                        greeks: Schema.optionalKey(
                          Schema.Struct({
                            delta: Schema.Number.annotate({
                              description:
                                "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                            }),
                            gamma: Schema.Number.annotate({
                              description:
                                'The change in delta per $0.01 change in the price of the underlying asset.',
                            }),
                            theta: Schema.Number.annotate({
                              description: "The change in the option's price per day.",
                            }),
                            vega: Schema.Number.annotate({
                              description:
                                "The change in the option's price per 1% increment in volatility.",
                            }),
                          }).annotate({
                            description:
                              'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                          }),
                        ),
                        implied_volatility: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                          }),
                        ),
                        last_quote: Schema.Struct({
                          ask: Schema.Number.annotate({ description: 'The ask price.' }),
                          ask_exchange: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                            }),
                          ),
                          ask_size: Schema.Number.annotate({ description: 'The ask size.' }),
                          bid: Schema.Number.annotate({ description: 'The bid price.' }),
                          bid_exchange: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                            }),
                          ),
                          bid_size: Schema.Number.annotate({ description: 'The bid size.' }),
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
                                  'The nanosecond timestamp of when this information was updated.',
                              }),
                          ),
                          midpoint: Schema.Number.annotate({
                            description: 'The average of the bid and ask price.',
                          }),
                          timeframe: Schema.optionalKey(
                            Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                              description: 'The time relevance of the data.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                        }),
                        last_trade: Schema.optionalKey(
                          Schema.Struct({
                            conditions: Schema.optionalKey(
                              Schema.Array(
                                Schema.Number.check(Schema.isInt32()).annotate({
                                  description: 'The condition code.',
                                }),
                              ).annotate({
                                description:
                                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                              }),
                            ),
                            exchange: Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                            }),
                            price: Schema.Number.annotate({
                              description:
                                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                            }),
                            sip_timestamp: Schema.Union([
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
                                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                              }),
                            size: Schema.Number.check(Schema.isInt32()).annotate({
                              description: 'The size of a trade (also known as volume).',
                            }),
                            timeframe: Schema.optionalKey(
                              Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                                description: 'The time relevance of the data.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                          }),
                        ),
                        open_interest: Schema.Number.annotate({
                          description:
                            'The quantity of this contract held at the end of the last trading day.',
                        }),
                        underlying_asset: Schema.Struct({
                          change_to_break_even: Schema.Number.annotate({
                            description: 'The change in price for the contract to break even.',
                          }),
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
                                  'The nanosecond timestamp of when this information was updated.',
                              }),
                          ),
                          price: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                            }),
                          ),
                          ticker: Schema.String.annotate({
                            description: "The ticker symbol for the contract's underlying asset.",
                          }),
                          timeframe: Schema.optionalKey(
                            Schema.Literals(['DELAYED', 'REAL-TIME']).annotate({
                              description: 'The time relevance of the data.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'The value of the underlying index.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                        }),
                      }).annotate({
                        description:
                          'Contains the requested snapshot data for the specified contract.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ underlyingAsset: Schema.String, optionContract: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          conditions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The condition code.',
                              }),
                            ).annotate({
                              description:
                                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                            }),
                          ),
                          exchange: Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
                            }),
                          ),
                          participant_timestamp: Schema.optionalKey(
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
                                  'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                              }),
                          ),
                          price: Schema.Number.annotate({
                            description:
                              'The price of the trade in the base currency of the crypto pair.',
                          }),
                          received_timestamp: Schema.optionalKey(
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
                                  'The nanosecond accuracy timestamp of when the tick was received by Massive.',
                              }),
                          ),
                          size: Schema.Number.annotate({
                            description: 'The size of a trade (also known as volume).',
                          }),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,id,participant_timestamp,price,received_timestamp,size\n1,1,191450340,1625097600103000000,35060,1625097600125000000,1.0434526\n2,1,191450341,1625097600368000000,35059.99,1625097600390000000,0.0058883\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['crypto:trades'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('timestamp')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('timestamp')))
            .annotate({ jsonSchemaExamples: ['timestamp'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          conditions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The condition code.',
                              }),
                            ).annotate({
                              description:
                                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                            }),
                          ),
                          correction: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The trade correction indicator.',
                            }),
                          ),
                          exchange: Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
                            }),
                          ),
                          participant_timestamp: Schema.optionalKey(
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
                                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
                              }),
                          ),
                          price: Schema.Number.annotate({
                            description:
                              'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
                          }),
                          sequence_number: Schema.optionalKey(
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
                                  'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
                              }),
                          ),
                          sip_timestamp: Schema.Union([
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
                                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                            }),
                          size: Schema.Number.annotate({
                            description: 'The size of a trade (also known as volume).',
                          }),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,participant_timestamp,price,sequence_number,sip_timestamp,size\n,46,1401715883806000000,6.91,1,1401715883806000000,1\n209,67,1401716547786000000,7.2,2,1401716547786000000,1\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['options:trades'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('timestamp')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('timestamp')))
            .annotate({ jsonSchemaExamples: ['timestamp'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          conditions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'The condition code.',
                              }),
                            ).annotate({
                              description:
                                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                            }),
                          ),
                          correction: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The trade correction indicator.',
                            }),
                          ),
                          decimal_size: Schema.String.annotate({
                            description:
                              'The size of the trade including the fractional component. This is represented as a decimal string.',
                          }),
                          exchange: Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                          id: Schema.String.annotate({
                            description:
                              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
                          }),
                          participant_timestamp: Schema.optionalKey(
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
                                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
                              }),
                          ),
                          price: Schema.Number.annotate({
                            description:
                              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                          }),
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
                                'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
                            }),
                          sip_timestamp: Schema.Union([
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
                                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                            }),
                          size: Schema.Number.annotate({
                            description: 'The size of a trade (also known as volume).',
                          }),
                          tape: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt32()).annotate({
                              description:
                                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                            }),
                          ),
                          trf_id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'The ID for the Trade Reporting Facility where the trade took place.',
                            }),
                          ),
                          trf_timestamp: Schema.optionalKey(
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
                                  'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
                              }),
                          ),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,id,participant_timestamp,price,sequence_number,sip_timestamp,size,tape,decimal_size\n"12,41",11,1,1517562000015577088,171.55,1063,1517562000016036581,100,3,100.0\n"12,41",11,2,1517562000015577600,171.55,1064,1517562000016038175,100,3,100.0\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['stocks:trades'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literal('timestamp')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('timestamp')))
            .annotate({ jsonSchemaExamples: ['timestamp'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
