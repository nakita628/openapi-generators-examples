import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          ask_exchange: Type.Optional(
                            Type.Integer({ description: 'The ask exchange ID' }),
                          ),
                          ask_price: Type.Optional(Type.Number({ description: 'The ask price.' })),
                          bid_exchange: Type.Optional(
                            Type.Integer({ description: 'The bid exchange ID' }),
                          ),
                          bid_price: Type.Optional(Type.Number({ description: 'The bid price.' })),
                          participant_timestamp: Type.Integer({
                            description:
                              'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
                          }),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,bid_exchange,bid_price,participant_timestamp\n48,,1.18565,,48,,1.18558,,1625097600000000000\n48,,1.18565,,48,,1.18559,,1625097600000000000\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes (BBO)',
      tags: ['fx:quotes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fxTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(Type.String()),
          'timestamp.gte': Type.Optional(Type.String()),
          'timestamp.gt': Type.Optional(Type.String()),
          'timestamp.lte': Type.Optional(Type.String()),
          'timestamp.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'desc',
            }),
          ),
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
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          ask_exchange: Type.Optional(
                            Type.Integer({ description: 'The ask exchange ID' }),
                          ),
                          ask_price: Type.Optional(Type.Number({ description: 'The ask price.' })),
                          ask_size: Type.Optional(
                            Type.Number({
                              description:
                                'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
                            }),
                          ),
                          bid_exchange: Type.Optional(
                            Type.Integer({ description: 'The bid exchange ID' }),
                          ),
                          bid_price: Type.Optional(Type.Number({ description: 'The bid price.' })),
                          bid_size: Type.Optional(
                            Type.Number({
                              description:
                                'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
                            }),
                          ),
                          sequence_number: Type.Integer({
                            description:
                              'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
                          }),
                          sip_timestamp: Type.Integer({
                            description:
                              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                          }),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,ask_size,bid_exchange,bid_price,bid_size,sequence_number,sip_timestamp\n323,282,10,316,277.5,1,789539218,1645119125346243600\n301,282,1,323,277.5,10,788994206,1645119118474271000\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes',
      tags: ['options:quotes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ optionsTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(Type.String()),
          'timestamp.gte': Type.Optional(Type.String()),
          'timestamp.gt': Type.Optional(Type.String()),
          'timestamp.lte': Type.Optional(Type.String()),
          'timestamp.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'desc',
            }),
          ),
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
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          ask_exchange: Type.Optional(
                            Type.Integer({ description: 'The ask exchange ID' }),
                          ),
                          ask_price: Type.Optional(Type.Number({ description: 'The ask price.' })),
                          ask_size: Type.Optional(
                            Type.Number({
                              description:
                                'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                            }),
                          ),
                          bid_exchange: Type.Optional(
                            Type.Integer({ description: 'The bid exchange ID' }),
                          ),
                          bid_price: Type.Optional(Type.Number({ description: 'The bid price.' })),
                          bid_size: Type.Optional(
                            Type.Number({
                              description:
                                'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                            }),
                          ),
                          conditions: Type.Optional(
                            Type.Array(Type.Integer({ description: 'The condition code.' }), {
                              description:
                                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                            }),
                          ),
                          indicators: Type.Optional(
                            Type.Array(Type.Integer({ description: 'The indicator code.' }), {
                              description:
                                'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
                            }),
                          ),
                          participant_timestamp: Type.Integer({
                            description:
                              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                          }),
                          sequence_number: Type.Integer({
                            description:
                              'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
                          }),
                          sip_timestamp: Type.Integer({
                            description:
                              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
                          }),
                          tape: Type.Optional(
                            Type.Integer({
                              description:
                                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                            }),
                          ),
                          trf_timestamp: Type.Optional(
                            Type.Integer({
                              description:
                                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
                            }),
                          ),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ask_exchange,ask_price,ask_size,bid_exchange,bid_price,bid_size,conditions,participant_timestamp,sequence_number,sip_timestamp,tape\n0,0,0,11,102.7,60,1,1517562000065321216,2060,1517562000065700260,3\n0,0,0,11,170,2,1,1517562000065408256,2061,1517562000065791515,3\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'A list of quotes.',
        },
      },
      summary: 'Quotes (NBBO)',
      tags: ['stocks:quotes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stockTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(Type.String()),
          'timestamp.gte': Type.Optional(Type.String()),
          'timestamp.gt': Type.Optional(Type.String()),
          'timestamp.lte': Type.Optional(Type.String()),
          'timestamp.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'desc',
            }),
          ),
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
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
          ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      count: Type.Integer({
                        description: 'The total number of results for this request.',
                        examples: [1],
                      }),
                      next_url: Type.Optional(
                        Type.String({
                          description:
                            'If present, this value can be used to fetch the next page of data.',
                        }),
                      ),
                      request_id: Type.String({
                        description: 'A request ID assigned by the server.',
                        examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                      }),
                      results: Type.Array(
                        Type.Object(
                          {
                            abbreviation: Type.Optional(
                              Type.String({
                                description: 'A commonly-used abbreviation for this condition.',
                              }),
                            ),
                            asset_class: Type.Union(
                              [
                                Type.Literal('stocks'),
                                Type.Literal('options'),
                                Type.Literal('crypto'),
                                Type.Literal('fx'),
                              ],
                              {
                                description:
                                  'An identifier for a group of similar financial instruments.',
                                examples: ['stocks'],
                              },
                            ),
                            data_types: Type.Array(
                              Type.Union(
                                [Type.Literal('trade'), Type.Literal('bbo'), Type.Literal('nbbo')],
                                {
                                  description:
                                    'The type of financial data represented by a data model.',
                                },
                              ),
                              { description: 'Data types that this condition applies to.' },
                            ),
                            description: Type.Optional(
                              Type.String({
                                description:
                                  'A short description of the semantics of this condition.',
                              }),
                            ),
                            exchange: Type.Optional(
                              Type.Integer({
                                description:
                                  'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                              }),
                            ),
                            id: Type.Integer({
                              description:
                                'An identifier used by Massive for this condition. Unique per data type.',
                            }),
                            legacy: Type.Optional(
                              Type.Boolean({
                                description:
                                  "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                              }),
                            ),
                            name: Type.String({
                              description: 'The name of this condition.',
                              examples: ['Acquisition'],
                            }),
                            sip_mapping: Type.Object(
                              {
                                CTA: Type.Optional(
                                  Type.String({
                                    description:
                                      'Condition code from the Consolidated Tape Association (CTA).',
                                  }),
                                ),
                                OPRA: Type.Optional(
                                  Type.String({
                                    description:
                                      'Condition code from the Options Price Reporting Authority (OPRA).',
                                  }),
                                ),
                                UTP: Type.Optional(
                                  Type.String({
                                    description: 'Condition code from UTP Plan (UTP).',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                              },
                            ),
                            type: Type.Union(
                              [
                                Type.Literal('sale_condition'),
                                Type.Literal('quote_condition'),
                                Type.Literal('sip_generated_flag'),
                                Type.Literal('financial_status_indicator'),
                                Type.Literal('short_sale_restriction_indicator'),
                                Type.Literal('settlement_condition'),
                                Type.Literal('market_condition'),
                                Type.Literal('trade_thru_exempt'),
                              ],
                              {
                                description:
                                  'An identifier for a collection of related conditions.',
                              },
                            ),
                            update_rules: Type.Optional(
                              Type.Object(
                                {
                                  consolidated: Type.Object(
                                    {
                                      updates_high_low: Type.Boolean({
                                        description:
                                          'Whether or not trades with this condition update the high/low.',
                                      }),
                                      updates_open_close: Type.Boolean({
                                        description:
                                          'Whether or not trades with this condition update the open/close.',
                                      }),
                                      updates_volume: Type.Boolean({
                                        description:
                                          'Whether or not trades with this condition update the volume.',
                                      }),
                                    },
                                    {
                                      description:
                                        'Describes aggregation rules on a consolidated (all exchanges) basis.',
                                    },
                                  ),
                                  market_center: Type.Object(
                                    {
                                      updates_high_low: Type.Boolean({
                                        description:
                                          'Whether or not trades with this condition update the high/low.',
                                      }),
                                      updates_open_close: Type.Boolean({
                                        description:
                                          'Whether or not trades with this condition update the open/close.',
                                      }),
                                      updates_volume: Type.Boolean({
                                        description:
                                          'Whether or not trades with this condition update the volume.',
                                      }),
                                    },
                                    {
                                      description:
                                        'Describes aggregation rules on a per-market-center basis.',
                                    },
                                  ),
                                },
                                { description: 'A list of aggregation rules.' },
                              ),
                            ),
                          },
                          {
                            description:
                              'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                          },
                        ),
                        { description: 'An array of conditions that match your query.' },
                      ),
                      status: Type.String({
                        description: "The status of this request's response.",
                        examples: ['OK'],
                      }),
                    },
                    {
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
                    },
                  ),
                ),
              ),
            },
            'text/csv': {
              example:
                'id,type,abbreviation,name,description,asset_class,sip_mapping,exchange,consolidated_updates_high_low,consolidated_updates_open_close,consolidated_updates_volume,market_center_updates_high_low,market_center_updates_open_close,market_center_updates_volume,data_types,legacy\n0,regular,,Regular Trade,,crypto,null,0,,,,,,,trade,false\n1,buy_or_sell_side,,Sell Side,The asset was sold at the prevailing best bid price on an exchange.,crypto,null,0,,,,,,,trade,false\n2,buy_or_sell_side,,Buy Side,The asset was bought at the prevailing best ask price on an exchange.,crypto,null,0,,,,,,,trade,false\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer({
                      description: 'The total number of results for this request.',
                      examples: [1],
                    }),
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request ID assigned by the server.',
                      examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Type.Array(
                      Type.Object(
                        {
                          abbreviation: Type.Optional(
                            Type.String({
                              description: 'A commonly-used abbreviation for this condition.',
                            }),
                          ),
                          asset_class: Type.Union(
                            [
                              Type.Literal('stocks'),
                              Type.Literal('options'),
                              Type.Literal('crypto'),
                              Type.Literal('fx'),
                            ],
                            {
                              description:
                                'An identifier for a group of similar financial instruments.',
                              examples: ['stocks'],
                            },
                          ),
                          data_types: Type.Array(
                            Type.Union(
                              [Type.Literal('trade'), Type.Literal('bbo'), Type.Literal('nbbo')],
                              {
                                description:
                                  'The type of financial data represented by a data model.',
                              },
                            ),
                            { description: 'Data types that this condition applies to.' },
                          ),
                          description: Type.Optional(
                            Type.String({
                              description:
                                'A short description of the semantics of this condition.',
                            }),
                          ),
                          exchange: Type.Optional(
                            Type.Integer({
                              description:
                                'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                            }),
                          ),
                          id: Type.Integer({
                            description:
                              'An identifier used by Massive for this condition. Unique per data type.',
                          }),
                          legacy: Type.Optional(
                            Type.Boolean({
                              description:
                                "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                            }),
                          ),
                          name: Type.String({
                            description: 'The name of this condition.',
                            examples: ['Acquisition'],
                          }),
                          sip_mapping: Type.Object(
                            {
                              CTA: Type.Optional(
                                Type.String({
                                  description:
                                    'Condition code from the Consolidated Tape Association (CTA).',
                                }),
                              ),
                              OPRA: Type.Optional(
                                Type.String({
                                  description:
                                    'Condition code from the Options Price Reporting Authority (OPRA).',
                                }),
                              ),
                              UTP: Type.Optional(
                                Type.String({ description: 'Condition code from UTP Plan (UTP).' }),
                              ),
                            },
                            {
                              description:
                                'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                            },
                          ),
                          type: Type.Union(
                            [
                              Type.Literal('sale_condition'),
                              Type.Literal('quote_condition'),
                              Type.Literal('sip_generated_flag'),
                              Type.Literal('financial_status_indicator'),
                              Type.Literal('short_sale_restriction_indicator'),
                              Type.Literal('settlement_condition'),
                              Type.Literal('market_condition'),
                              Type.Literal('trade_thru_exempt'),
                            ],
                            {
                              description: 'An identifier for a collection of related conditions.',
                            },
                          ),
                          update_rules: Type.Optional(
                            Type.Object(
                              {
                                consolidated: Type.Object(
                                  {
                                    updates_high_low: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the high/low.',
                                    }),
                                    updates_open_close: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the open/close.',
                                    }),
                                    updates_volume: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the volume.',
                                    }),
                                  },
                                  {
                                    description:
                                      'Describes aggregation rules on a consolidated (all exchanges) basis.',
                                  },
                                ),
                                market_center: Type.Object(
                                  {
                                    updates_high_low: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the high/low.',
                                    }),
                                    updates_open_close: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the open/close.',
                                    }),
                                    updates_volume: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the volume.',
                                    }),
                                  },
                                  {
                                    description:
                                      'Describes aggregation rules on a per-market-center basis.',
                                  },
                                ),
                              },
                              { description: 'A list of aggregation rules.' },
                            ),
                          ),
                        },
                        {
                          description:
                            'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                        },
                      ),
                      { description: 'An array of conditions that match your query.' },
                    ),
                    status: Type.String({
                      description: "The status of this request's response.",
                      examples: ['OK'],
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer({
                      description: 'The total number of results for this request.',
                      examples: [1],
                    }),
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request ID assigned by the server.',
                      examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Type.Array(
                      Type.Object(
                        {
                          abbreviation: Type.Optional(
                            Type.String({
                              description: 'A commonly-used abbreviation for this condition.',
                            }),
                          ),
                          asset_class: Type.Union(
                            [
                              Type.Literal('stocks'),
                              Type.Literal('options'),
                              Type.Literal('crypto'),
                              Type.Literal('fx'),
                            ],
                            {
                              description:
                                'An identifier for a group of similar financial instruments.',
                              examples: ['stocks'],
                            },
                          ),
                          data_types: Type.Array(
                            Type.Union(
                              [Type.Literal('trade'), Type.Literal('bbo'), Type.Literal('nbbo')],
                              {
                                description:
                                  'The type of financial data represented by a data model.',
                              },
                            ),
                            { description: 'Data types that this condition applies to.' },
                          ),
                          description: Type.Optional(
                            Type.String({
                              description:
                                'A short description of the semantics of this condition.',
                            }),
                          ),
                          exchange: Type.Optional(
                            Type.Integer({
                              description:
                                'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
                            }),
                          ),
                          id: Type.Integer({
                            description:
                              'An identifier used by Massive for this condition. Unique per data type.',
                          }),
                          legacy: Type.Optional(
                            Type.Boolean({
                              description:
                                "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
                            }),
                          ),
                          name: Type.String({
                            description: 'The name of this condition.',
                            examples: ['Acquisition'],
                          }),
                          sip_mapping: Type.Object(
                            {
                              CTA: Type.Optional(
                                Type.String({
                                  description:
                                    'Condition code from the Consolidated Tape Association (CTA).',
                                }),
                              ),
                              OPRA: Type.Optional(
                                Type.String({
                                  description:
                                    'Condition code from the Options Price Reporting Authority (OPRA).',
                                }),
                              ),
                              UTP: Type.Optional(
                                Type.String({ description: 'Condition code from UTP Plan (UTP).' }),
                              ),
                            },
                            {
                              description:
                                'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
                            },
                          ),
                          type: Type.Union(
                            [
                              Type.Literal('sale_condition'),
                              Type.Literal('quote_condition'),
                              Type.Literal('sip_generated_flag'),
                              Type.Literal('financial_status_indicator'),
                              Type.Literal('short_sale_restriction_indicator'),
                              Type.Literal('settlement_condition'),
                              Type.Literal('market_condition'),
                              Type.Literal('trade_thru_exempt'),
                            ],
                            {
                              description: 'An identifier for a collection of related conditions.',
                            },
                          ),
                          update_rules: Type.Optional(
                            Type.Object(
                              {
                                consolidated: Type.Object(
                                  {
                                    updates_high_low: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the high/low.',
                                    }),
                                    updates_open_close: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the open/close.',
                                    }),
                                    updates_volume: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the volume.',
                                    }),
                                  },
                                  {
                                    description:
                                      'Describes aggregation rules on a consolidated (all exchanges) basis.',
                                  },
                                ),
                                market_center: Type.Object(
                                  {
                                    updates_high_low: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the high/low.',
                                    }),
                                    updates_open_close: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the open/close.',
                                    }),
                                    updates_volume: Type.Boolean({
                                      description:
                                        'Whether or not trades with this condition update the volume.',
                                    }),
                                  },
                                  {
                                    description:
                                      'Describes aggregation rules on a per-market-center basis.',
                                  },
                                ),
                              },
                              { description: 'A list of aggregation rules.' },
                            ),
                          ),
                        },
                        {
                          description:
                            'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
                        },
                      ),
                      { description: 'An array of conditions that match your query.' },
                    ),
                    status: Type.String({
                      description: "The status of this request's response.",
                      examples: ['OK'],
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
      toStandardSchemaV1(
        Type.Object({
          asset_class: Type.Optional(
            Type.Union(
              [
                Type.Literal('stocks'),
                Type.Literal('options'),
                Type.Literal('crypto'),
                Type.Literal('fx'),
              ],
              {
                description: 'An identifier for a group of similar financial instruments.',
                examples: ['stocks'],
              },
            ),
          ),
          data_type: Type.Optional(
            Type.Union([Type.Literal('trade'), Type.Literal('bbo'), Type.Literal('nbbo')], {
              description: 'The type of financial data represented by a data model.',
            }),
          ),
          id: Type.Optional(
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
          sip: Type.Optional(
            Type.Union([Type.Literal('CTA'), Type.Literal('UTP'), Type.Literal('OPRA')], {
              description: 'One of the SIPs.',
            }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('asset_class'),
                Type.Literal('id'),
                Type.Literal('type'),
                Type.Literal('name'),
                Type.Literal('data_types'),
                Type.Literal('legacy'),
              ],
              { examples: ['asset_class'], default: 'asset_class' },
            ),
          ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      next_url: Type.Optional(
                        Type.String({
                          description:
                            'If present, this value can be used to fetch the next page of data.',
                        }),
                      ),
                      request_id: Type.String({
                        description: 'A request id assigned by the server.',
                      }),
                      results: Type.Optional(
                        Type.Array(
                          Type.Object({
                            cash_amount: Type.Number({
                              description: 'The cash amount of the dividend per share owned.',
                            }),
                            currency: Type.Optional(
                              Type.String({
                                description: 'The currency in which the dividend is paid.',
                              }),
                            ),
                            declaration_date: Type.Optional(
                              Type.String({
                                description: 'The date that the dividend was announced.',
                              }),
                            ),
                            dividend_type: Type.Union(
                              [
                                Type.Literal('CD'),
                                Type.Literal('SC'),
                                Type.Literal('LT'),
                                Type.Literal('ST'),
                              ],
                              {
                                description:
                                  'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
                              },
                            ),
                            ex_dividend_date: Type.String({
                              description:
                                'The date that the stock first trades without the dividend, determined by the exchange.',
                            }),
                            frequency: Type.Integer({
                              description:
                                'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
                            }),
                            id: Type.String({
                              description: 'The unique identifier of the dividend.',
                            }),
                            pay_date: Type.Optional(
                              Type.String({
                                description: 'The date that the dividend is paid out.',
                              }),
                            ),
                            record_date: Type.Optional(
                              Type.String({
                                description:
                                  'The date that the stock must be held to receive the dividend, set by the company.',
                              }),
                            ),
                            ticker: Type.String({
                              description: 'The ticker symbol of the dividend.',
                            }),
                          }),
                          { description: 'An array of results containing the requested data.' },
                        ),
                      ),
                      status: Type.Optional(
                        Type.String({ description: "The status of this request's response." }),
                      ),
                    },
                    {
                      description: 'A list of dividends.',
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
                    },
                  ),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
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
      toStandardSchemaV1(
        Type.Object({
          ticker: Type.Optional(Type.String()),
          ex_dividend_date: Type.Optional(Type.String({ format: 'date' })),
          record_date: Type.Optional(Type.String({ format: 'date' })),
          declaration_date: Type.Optional(Type.String({ format: 'date' })),
          pay_date: Type.Optional(Type.String({ format: 'date' })),
          frequency: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(12),
              Type.Literal(24),
              Type.Literal(52),
            ]),
          ),
          cash_amount: Type.Optional(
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
          dividend_type: Type.Optional(
            Type.Union(
              [Type.Literal('CD'), Type.Literal('SC'), Type.Literal('LT'), Type.Literal('ST')],
              {
                description:
                  'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
              },
            ),
          ),
          'ticker.gte': Type.Optional(Type.String()),
          'ticker.gt': Type.Optional(Type.String()),
          'ticker.lte': Type.Optional(Type.String()),
          'ticker.lt': Type.Optional(Type.String()),
          'ex_dividend_date.gte': Type.Optional(Type.String({ format: 'date' })),
          'ex_dividend_date.gt': Type.Optional(Type.String({ format: 'date' })),
          'ex_dividend_date.lte': Type.Optional(Type.String({ format: 'date' })),
          'ex_dividend_date.lt': Type.Optional(Type.String({ format: 'date' })),
          'record_date.gte': Type.Optional(Type.String({ format: 'date' })),
          'record_date.gt': Type.Optional(Type.String({ format: 'date' })),
          'record_date.lte': Type.Optional(Type.String({ format: 'date' })),
          'record_date.lt': Type.Optional(Type.String({ format: 'date' })),
          'declaration_date.gte': Type.Optional(Type.String({ format: 'date' })),
          'declaration_date.gt': Type.Optional(Type.String({ format: 'date' })),
          'declaration_date.lte': Type.Optional(Type.String({ format: 'date' })),
          'declaration_date.lt': Type.Optional(Type.String({ format: 'date' })),
          'pay_date.gte': Type.Optional(Type.String({ format: 'date' })),
          'pay_date.gt': Type.Optional(Type.String({ format: 'date' })),
          'pay_date.lte': Type.Optional(Type.String({ format: 'date' })),
          'pay_date.lt': Type.Optional(Type.String({ format: 'date' })),
          'cash_amount.gte': Type.Optional(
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
          'cash_amount.gt': Type.Optional(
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
          'cash_amount.lte': Type.Optional(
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
          'cash_amount.lt': Type.Optional(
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
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('ex_dividend_date'),
                Type.Literal('pay_date'),
                Type.Literal('declaration_date'),
                Type.Literal('record_date'),
                Type.Literal('cash_amount'),
                Type.Literal('ticker'),
              ],
              { examples: ['ex_dividend_date'], default: 'ex_dividend_date' },
            ),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                        examples: [1],
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request ID assigned by the server.',
                      examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            acronym: Type.Optional(
                              Type.String({
                                description: 'A commonly used abbreviation for this exchange.',
                                examples: ['AMEX'],
                              }),
                            ),
                            asset_class: Type.Union(
                              [
                                Type.Literal('stocks'),
                                Type.Literal('options'),
                                Type.Literal('crypto'),
                                Type.Literal('fx'),
                                Type.Literal('futures'),
                              ],
                              {
                                description:
                                  'An identifier for a group of similar financial instruments.',
                                examples: ['stocks'],
                              },
                            ),
                            id: Type.Integer({
                              description: 'A unique identifier used by Massive for this exchange.',
                              examples: [1],
                            }),
                            locale: Type.Union([Type.Literal('us'), Type.Literal('global')], {
                              description: 'An identifier for a geographical location.',
                              examples: ['us'],
                            }),
                            mic: Type.Optional(
                              Type.String({
                                description:
                                  'The Market Identifier Code of this exchange (see ISO 10383).',
                                examples: ['XASE'],
                              }),
                            ),
                            name: Type.String({
                              description: 'Name of this exchange.',
                              examples: ['NYSE American, LLC'],
                            }),
                            operating_mic: Type.Optional(
                              Type.String({
                                description: 'The MIC of the entity that operates this exchange.',
                                examples: ['XNYS'],
                              }),
                            ),
                            participant_id: Type.Optional(
                              Type.String({
                                description: "The ID used by SIP's to represent this exchange.",
                                examples: ['A'],
                              }),
                            ),
                            type: Type.Union(
                              [Type.Literal('exchange'), Type.Literal('TRF'), Type.Literal('SIP')],
                              {
                                description: 'Represents the type of exchange.',
                                examples: ['exchange'],
                              },
                            ),
                            url: Type.Optional(
                              Type.String({
                                description: "A link to this exchange's website, if one exists.",
                                examples: ['https://www.nyse.com/markets/nyse-american'],
                              }),
                            ),
                          },
                          { description: 'An entity that reports trades.' },
                        ),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({
                      description: "The status of this request's response.",
                      examples: ['OK'],
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'id,type,asset_class,locale,name,acronym,mic,operating_mic,participant_id,url\n1,exchange,stocks,us,"NYSE American, LLC",AMEX,XASE,XNYS,65,https://www.nyse.com/markets/nyse-american\n2,exchange,stocks,us,"Nasdaq OMX BX, Inc.",,XBOS,XNAS,66,https://www.nasdaq.com/solutions/nasdaq-bx-stock-market\n3,exchange,stocks,us,"NYSE National, Inc.",NSX,XCIS,XNYS,67,https://www.nyse.com/markets/nyse-national\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                        examples: [1],
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request ID assigned by the server.',
                      examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    status: Type.String({
                      description: "The status of this request's response.",
                      examples: ['OK'],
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                        examples: [1],
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request ID assigned by the server.',
                      examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    status: Type.String({
                      description: "The status of this request's response.",
                      examples: ['OK'],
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
      toStandardSchemaV1(
        Type.Object({
          asset_class: Type.Optional(
            Type.Union(
              [
                Type.Literal('stocks'),
                Type.Literal('options'),
                Type.Literal('crypto'),
                Type.Literal('fx'),
                Type.Literal('futures'),
              ],
              {
                description: 'An identifier for a group of similar financial instruments.',
                examples: ['stocks'],
              },
            ),
          ),
          locale: Type.Optional(
            Type.Union([Type.Literal('us'), Type.Literal('global')], {
              description: 'An identifier for a geographical location.',
              examples: ['us'],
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            additional_underlyings: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  amount: Type.Optional(
                                    Type.Number({
                                      description:
                                        'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                                    }),
                                  ),
                                  type: Type.Optional(
                                    Type.String({
                                      description:
                                        'The type of the additional underlying asset, either equity or currency.',
                                    }),
                                  ),
                                  underlying: Type.Optional(
                                    Type.String({
                                      description: 'The name of the additional underlying asset.',
                                    }),
                                  ),
                                }),
                                {
                                  description:
                                    'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                                },
                              ),
                            ),
                            cfi: Type.Optional(
                              Type.String({
                                description:
                                  'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
                              }),
                            ),
                            company_ticker: Type.Optional(
                              Type.String({
                                description:
                                  'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
                              }),
                            ),
                            contract_type: Type.Optional(
                              Type.String({
                                description:
                                  'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                              }),
                            ),
                            correction: Type.Optional(
                              Type.Integer({
                                description: 'The correction number for this option contract.',
                              }),
                            ),
                            exercise_style: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('american'),
                                  Type.Literal('european'),
                                  Type.Literal('bermudan'),
                                ],
                                {
                                  description:
                                    'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                                },
                              ),
                            ),
                            expiration_date: Type.Optional(
                              Type.String({
                                description: "The contract's expiration date in YYYY-MM-DD format.",
                              }),
                            ),
                            metric: Type.Optional(
                              Type.String({
                                description:
                                  'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
                              }),
                            ),
                            primary_exchange: Type.Optional(
                              Type.String({
                                description:
                                  'The MIC code of the primary exchange that this contract is listed on.',
                              }),
                            ),
                            report_time: Type.Optional(
                              Type.Union([Type.Literal('AM'), Type.Literal('PM')], {
                                description:
                                  'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                              }),
                            ),
                            reporting_period: Type.Optional(
                              Type.String({
                                description:
                                  'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
                              }),
                            ),
                            scale: Type.Optional(
                              Type.Integer({
                                description:
                                  'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
                              }),
                            ),
                            shares_per_contract: Type.Optional(
                              Type.Number({
                                description: 'The number of shares per contract for this contract.',
                              }),
                            ),
                            strike_price: Type.Optional(
                              Type.Number({
                                description: 'The strike price of the option contract.',
                              }),
                            ),
                            ticker: Type.Optional(
                              Type.String({ description: 'The ticker for the option contract.' }),
                            ),
                            type: Type.Optional(
                              Type.Union([Type.Literal('standard'), Type.Literal('binary')], {
                                description:
                                  'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                              }),
                            ),
                            underlying_ticker: Type.Optional(
                              Type.String({
                                description:
                                  'The underlying ticker that the option contract relates to.',
                              }),
                            ),
                            underlying_type: Type.Optional(
                              Type.Union([Type.Literal('kpi'), Type.Literal('equity')], {
                                description:
                                  'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Contains the requested data for the specified options contract.',
                          },
                        ),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: "The status of this request's response." }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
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
      toStandardSchemaV1(
        Type.Object({
          underlying_ticker: Type.Optional(Type.String()),
          ticker: Type.Optional(Type.String()),
          contract_type: Type.Optional(Type.Union([Type.Literal('call'), Type.Literal('put')])),
          expiration_date: Type.Optional(Type.String()),
          as_of: Type.Optional(Type.String()),
          strike_price: Type.Optional(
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
          expired: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'underlying_ticker.gte': Type.Optional(Type.String()),
          'underlying_ticker.gt': Type.Optional(Type.String()),
          'underlying_ticker.lte': Type.Optional(Type.String()),
          'underlying_ticker.lt': Type.Optional(Type.String()),
          'expiration_date.gte': Type.Optional(Type.String()),
          'expiration_date.gt': Type.Optional(Type.String()),
          'expiration_date.lte': Type.Optional(Type.String()),
          'expiration_date.lt': Type.Optional(Type.String()),
          'strike_price.gte': Type.Optional(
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
          'strike_price.gt': Type.Optional(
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
          'strike_price.lte': Type.Optional(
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
          'strike_price.lt': Type.Optional(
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
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('ticker'),
                Type.Literal('underlying_ticker'),
                Type.Literal('expiration_date'),
                Type.Literal('strike_price'),
              ],
              { examples: ['ticker'], default: 'ticker' },
            ),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Object(
                        {
                          additional_underlyings: Type.Optional(
                            Type.Array(
                              Type.Object({
                                amount: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                                  }),
                                ),
                                type: Type.Optional(
                                  Type.String({
                                    description:
                                      'The type of the additional underlying asset, either equity or currency.',
                                  }),
                                ),
                                underlying: Type.Optional(
                                  Type.String({
                                    description: 'The name of the additional underlying asset.',
                                  }),
                                ),
                              }),
                              {
                                description:
                                  'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
                              },
                            ),
                          ),
                          cfi: Type.Optional(
                            Type.String({
                              description:
                                'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
                            }),
                          ),
                          company_ticker: Type.Optional(
                            Type.String({
                              description:
                                'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
                            }),
                          ),
                          contract_type: Type.Optional(
                            Type.String({
                              description:
                                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                            }),
                          ),
                          correction: Type.Optional(
                            Type.Integer({
                              description: 'The correction number for this option contract.',
                            }),
                          ),
                          exercise_style: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('american'),
                                Type.Literal('european'),
                                Type.Literal('bermudan'),
                              ],
                              {
                                description:
                                  'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                              },
                            ),
                          ),
                          expiration_date: Type.Optional(
                            Type.String({
                              description: "The contract's expiration date in YYYY-MM-DD format.",
                            }),
                          ),
                          metric: Type.Optional(
                            Type.String({
                              description:
                                'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
                            }),
                          ),
                          primary_exchange: Type.Optional(
                            Type.String({
                              description:
                                'The MIC code of the primary exchange that this contract is listed on.',
                            }),
                          ),
                          report_time: Type.Optional(
                            Type.Union([Type.Literal('AM'), Type.Literal('PM')], {
                              description:
                                'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
                            }),
                          ),
                          reporting_period: Type.Optional(
                            Type.String({
                              description:
                                'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
                            }),
                          ),
                          scale: Type.Optional(
                            Type.Integer({
                              description:
                                'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
                            }),
                          ),
                          shares_per_contract: Type.Optional(
                            Type.Number({
                              description: 'The number of shares per contract for this contract.',
                            }),
                          ),
                          strike_price: Type.Optional(
                            Type.Number({
                              description: 'The strike price of the option contract.',
                            }),
                          ),
                          ticker: Type.Optional(
                            Type.String({ description: 'The ticker for the option contract.' }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal('standard'), Type.Literal('binary')], {
                              description:
                                'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
                            }),
                          ),
                          underlying_ticker: Type.Optional(
                            Type.String({
                              description:
                                'The underlying ticker that the option contract relates to.',
                            }),
                          ),
                          underlying_type: Type.Optional(
                            Type.Union([Type.Literal('kpi'), Type.Literal('equity')], {
                              description:
                                'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Contains the requested data for the specified options contract.',
                        },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: "The status of this request's response." }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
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
    validator('param', toStandardSchemaV1(Type.Object({ options_ticker: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ as_of: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          execution_date: Type.String({
                            description:
                              'The execution date of the stock split. On this date the stock split was applied.',
                          }),
                          id: Type.String({
                            description: 'The unique identifier for this stock split.',
                          }),
                          split_from: Type.Number({
                            description:
                              'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
                          }),
                          split_to: Type.Number({
                            description:
                              'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
                          }),
                          ticker: Type.String({
                            description: 'The ticker symbol of the stock split.',
                          }),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: "The status of this request's response." }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ticker,execution_date,split_from,split_to\nAAPL,2020-08-31,1.0,4.0\nAAPL,2005-02-28,1.0,2.0\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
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
      toStandardSchemaV1(
        Type.Object({
          ticker: Type.Optional(Type.String()),
          execution_date: Type.Optional(Type.String({ format: 'date' })),
          reverse_split: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          'ticker.gte': Type.Optional(Type.String()),
          'ticker.gt': Type.Optional(Type.String()),
          'ticker.lte': Type.Optional(Type.String()),
          'ticker.lt': Type.Optional(Type.String()),
          'execution_date.gte': Type.Optional(Type.String({ format: 'date' })),
          'execution_date.gt': Type.Optional(Type.String({ format: 'date' })),
          'execution_date.lte': Type.Optional(Type.String({ format: 'date' })),
          'execution_date.lt': Type.Optional(Type.String({ format: 'date' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('execution_date'), Type.Literal('ticker')], {
              examples: ['execution_date'],
              default: 'execution_date',
            }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                    ),
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          active: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not the asset is actively traded. False means the asset has been delisted.',
                            }),
                          ),
                          base_currency_name: Type.Optional(
                            Type.String({
                              description:
                                'The name of the currency that this asset is priced against.',
                            }),
                          ),
                          base_currency_symbol: Type.Optional(
                            Type.String({
                              description:
                                'The ISO 4217 code of the currency that this asset is priced against.',
                            }),
                          ),
                          cik: Type.Optional(
                            Type.String({
                              description:
                                'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
                            }),
                          ),
                          composite_figi: Type.Optional(
                            Type.String({
                              description:
                                'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                            }),
                          ),
                          currency_name: Type.Optional(
                            Type.String({
                              description:
                                'The name of the currency that this asset is traded with.',
                            }),
                          ),
                          currency_symbol: Type.Optional(
                            Type.String({
                              description:
                                'The ISO 4217 code of the currency that this asset is traded with.',
                            }),
                          ),
                          delisted_utc: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The last date that the asset was traded.',
                            }),
                          ),
                          last_updated_utc: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The information is accurate up to this time.',
                            }),
                          ),
                          locale: Type.Union([Type.Literal('us'), Type.Literal('global')], {
                            description: 'The locale of the asset.',
                          }),
                          market: Type.Union(
                            [
                              Type.Literal('stocks'),
                              Type.Literal('crypto'),
                              Type.Literal('fx'),
                              Type.Literal('otc'),
                              Type.Literal('indices'),
                            ],
                            { description: 'The market type of the asset.' },
                          ),
                          name: Type.String({
                            description:
                              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
                          }),
                          primary_exchange: Type.Optional(
                            Type.String({
                              description:
                                'The ISO code of the primary listing exchange for this asset.',
                            }),
                          ),
                          share_class_figi: Type.Optional(
                            Type.String({
                              description:
                                'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                            }),
                          ),
                          ticker: Type.String({
                            description: 'The exchange symbol that this item is traded under.',
                          }),
                          type: Type.Optional(
                            Type.String({
                              description:
                                'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
                            }),
                          ),
                        }),
                        {
                          description:
                            'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
                        },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: "The status of this request's response." }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'ticker,name,market,locale,primary_exchange,type,active,currency_name,cik,composite_figi,share_class_figi,last_updated_utc\nA,Agilent Technologies Inc.,stocks,us,XNYS,CS,true,usd,0001090872,BBG000BWQYZ5,BBG001SCTQY4,2021-04-25T00:00:00Z\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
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
      toStandardSchemaV1(
        Type.Object({
          ticker: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('CS'),
              Type.Literal('ADRC'),
              Type.Literal('ADRP'),
              Type.Literal('ADRR'),
              Type.Literal('UNIT'),
              Type.Literal('RIGHT'),
              Type.Literal('PFD'),
              Type.Literal('FUND'),
              Type.Literal('SP'),
              Type.Literal('WARRANT'),
              Type.Literal('INDEX'),
              Type.Literal('ETF'),
              Type.Literal('ETN'),
              Type.Literal('OS'),
              Type.Literal('GDR'),
              Type.Literal('OTHER'),
              Type.Literal('NYRS'),
              Type.Literal('AGEN'),
              Type.Literal('EQLK'),
              Type.Literal('BOND'),
              Type.Literal('ADRW'),
              Type.Literal('BASKET'),
              Type.Literal('LT'),
            ]),
          ),
          market: Type.Optional(
            Type.Union([
              Type.Literal('stocks'),
              Type.Literal('crypto'),
              Type.Literal('fx'),
              Type.Literal('otc'),
              Type.Literal('indices'),
            ]),
          ),
          exchange: Type.Optional(Type.String()),
          cusip: Type.Optional(Type.String()),
          cik: Type.Optional(Type.String()),
          date: Type.Optional(Type.String({ format: 'date' })),
          search: Type.Optional(Type.String()),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'ticker.gte': Type.Optional(Type.String()),
          'ticker.gt': Type.Optional(Type.String()),
          'ticker.lte': Type.Optional(Type.String()),
          'ticker.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('ticker'),
                Type.Literal('name'),
                Type.Literal('market'),
                Type.Literal('locale'),
                Type.Literal('primary_exchange'),
                Type.Literal('type'),
                Type.Literal('currency_symbol'),
                Type.Literal('currency_name'),
                Type.Literal('base_currency_symbol'),
                Type.Literal('base_currency_name'),
                Type.Literal('cik'),
                Type.Literal('composite_figi'),
                Type.Literal('share_class_figi'),
                Type.Literal('last_updated_utc'),
                Type.Literal('delisted_utc'),
              ],
              { examples: ['ticker'], default: 'ticker' },
            ),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                        examples: [1],
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request ID assigned by the server.',
                      examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            asset_class: Type.Union(
                              [
                                Type.Literal('stocks'),
                                Type.Literal('options'),
                                Type.Literal('crypto'),
                                Type.Literal('fx'),
                                Type.Literal('indices'),
                              ],
                              {
                                description:
                                  'An identifier for a group of similar financial instruments.',
                                examples: ['stocks'],
                              },
                            ),
                            code: Type.String({
                              description: 'A code used by Massive to refer to this ticker type.',
                              examples: ['CS'],
                            }),
                            description: Type.String({
                              description: 'A short description of this ticker type.',
                              examples: ['Common Stock'],
                            }),
                            locale: Type.Union([Type.Literal('us'), Type.Literal('global')], {
                              description: 'An identifier for a geographical location.',
                              examples: ['us'],
                            }),
                          },
                          {
                            description:
                              'Describes the type of financial instrument represented by a ticker.',
                          },
                        ),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({
                      description: "The status of this request's response.",
                      examples: ['OK'],
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'code,description,asset_class,locale\nCS,Common Stock,stocks,us\nPFD,Preferred Stock,stocks,us\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                        examples: [1],
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request ID assigned by the server.',
                      examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    status: Type.String({
                      description: "The status of this request's response.",
                      examples: ['OK'],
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                        examples: [1],
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request ID assigned by the server.',
                      examples: ['31d59dda-80e5-4721-8496-d0d32a654afe'],
                    }),
                    status: Type.String({
                      description: "The status of this request's response.",
                      examples: ['OK'],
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
      toStandardSchemaV1(
        Type.Object({
          asset_class: Type.Optional(
            Type.Union(
              [
                Type.Literal('stocks'),
                Type.Literal('options'),
                Type.Literal('crypto'),
                Type.Literal('fx'),
                Type.Literal('indices'),
              ],
              {
                description: 'An identifier for a group of similar financial instruments.',
                examples: ['stocks'],
              },
            ),
          ),
          locale: Type.Optional(
            Type.Union([Type.Literal('us'), Type.Literal('global')], {
              description: 'An identifier for a geographical location.',
              examples: ['us'],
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'The total number of results for this request.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Object(
                        {
                          active: Type.Boolean({
                            description:
                              'Whether or not the asset is actively traded. False means the asset has been delisted.',
                          }),
                          address: Type.Optional(
                            Type.Object(
                              {
                                address1: Type.Optional(
                                  Type.String({
                                    description:
                                      "The first line of the company's headquarters address.",
                                  }),
                                ),
                                address2: Type.Optional(
                                  Type.String({
                                    description:
                                      "The second line of the company's headquarters address, if applicable.",
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({
                                    description: "The city of the company's headquarters address.",
                                  }),
                                ),
                                postal_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "The postal code of the company's headquarters address.",
                                  }),
                                ),
                                state: Type.Optional(
                                  Type.String({
                                    description: "The state of the company's headquarters address.",
                                  }),
                                ),
                              },
                              { description: 'Company headquarters address details.' },
                            ),
                          ),
                          branding: Type.Optional(
                            Type.Object(
                              {
                                icon_url: Type.Optional(
                                  Type.String({
                                    description:
                                      "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
                                  }),
                                ),
                                logo_url: Type.Optional(
                                  Type.String({
                                    description:
                                      'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
                                  }),
                                ),
                              },
                              { description: 'Provides URLs aiding in visual identification.' },
                            ),
                          ),
                          cik: Type.Optional(
                            Type.String({
                              description:
                                'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
                            }),
                          ),
                          composite_figi: Type.Optional(
                            Type.String({
                              description:
                                'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                            }),
                          ),
                          currency_name: Type.String({
                            description: 'The name of the currency that this asset is traded with.',
                          }),
                          delisted_utc: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The last date that the asset was traded.',
                            }),
                          ),
                          description: Type.Optional(
                            Type.String({
                              description: 'A description of the company and what they do/offer.',
                            }),
                          ),
                          homepage_url: Type.Optional(
                            Type.String({
                              description: "The URL of the company's website homepage.",
                            }),
                          ),
                          list_date: Type.Optional(
                            Type.String({
                              description:
                                "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
                            }),
                          ),
                          locale: Type.Union([Type.Literal('us'), Type.Literal('global')], {
                            description: 'The locale of the asset.',
                          }),
                          market: Type.Union(
                            [
                              Type.Literal('stocks'),
                              Type.Literal('crypto'),
                              Type.Literal('fx'),
                              Type.Literal('otc'),
                              Type.Literal('indices'),
                            ],
                            { description: 'The market type of the asset.' },
                          ),
                          market_cap: Type.Optional(
                            Type.Number({
                              description:
                                'The most recent close price of the ticker multiplied by weighted outstanding shares.',
                            }),
                          ),
                          name: Type.String({
                            description:
                              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
                          }),
                          phone_number: Type.Optional(
                            Type.String({
                              description: 'The phone number for the company behind this ticker.',
                            }),
                          ),
                          primary_exchange: Type.Optional(
                            Type.String({
                              description:
                                'The ISO code of the primary listing exchange for this asset.',
                            }),
                          ),
                          round_lot: Type.Optional(
                            Type.Number({ description: 'Round lot size of this security.' }),
                          ),
                          share_class_figi: Type.Optional(
                            Type.String({
                              description:
                                'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
                            }),
                          ),
                          share_class_shares_outstanding: Type.Optional(
                            Type.Number({
                              description:
                                'The recorded number of outstanding shares for this particular share class.',
                            }),
                          ),
                          sic_code: Type.Optional(
                            Type.String({
                              description:
                                'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
                            }),
                          ),
                          sic_description: Type.Optional(
                            Type.String({
                              description: "A description of this ticker's SIC code.",
                            }),
                          ),
                          ticker: Type.String({
                            description: 'The exchange symbol that this item is traded under.',
                          }),
                          ticker_root: Type.Optional(
                            Type.String({
                              description:
                                'The root of a specified ticker. For example, the root of BRK.A is BRK.',
                            }),
                          ),
                          ticker_suffix: Type.Optional(
                            Type.String({
                              description:
                                'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
                            }),
                          ),
                          total_employees: Type.Optional(
                            Type.Number({
                              description: 'The approximate number of employees for the company.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.String({
                              description:
                                'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
                            }),
                          ),
                          weighted_shares_outstanding: Type.Optional(
                            Type.Number({
                              description:
                                'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
                            }),
                          ),
                        },
                        { description: 'Ticker with details.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: "The status of this request's response." }),
                    ),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                "ticker,name,market,locale,primary_exchange,type,active,currency_name,cik,composite_figi,share_class_figi,share_class_shares_outstanding,weighted_shares_outstanding,round_lot,market_cap,phone_number,address1,address2,city,state,postal_code,sic_code,sic_description,ticker_root,total_employees,list_date,homepage_url,description,branding/logo_url,branding/icon_url\nAAPL,Apple Inc.,stocks,us,XNAS,CS,true,usd,0000320193,BBG000B9XRY4,BBG001S5N8V8,16406400000,16334371000,100,2771126040150,(408) 996-1010,One Apple Park Way,,Cupertino,CA,95014,3571,ELECTRONIC COMPUTERS,AAPL,154000,1980-12-12,https://www.apple.com,\"Apple designs a wide variety of consumer electronic devices, including smartphones (iPhone), tablets (iPad), PCs (Mac), smartwatches (Apple Watch), AirPods, and TV boxes (Apple TV), among others. The iPhone makes up the majority of Apple's total revenue. In addition, Apple offers its customers a variety of services such as Apple Music, iCloud, Apple Care, Apple TV+, Apple Arcade, Apple Card, and Apple Pay, among others. Apple's products run internally developed software and semiconductors, and the firm is well known for its integration of hardware, software and services. Apple's products are distributed online as well as through company-owned stores and third-party retailers. The company generates roughly 40% of its revenue from the Americas, with the remainder earned internationally.\",https://api.polygon.io/v1/reference/company-branding/d3d3LmFwcGxlLmNvbQ/images/2022-01-10_logo.svg,https://api.polygon.io/v1/reference/company-branding/d3d3LmFwcGxlLmNvbQ/images/2022-01-10_icon.png\n",
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Reference Tickers.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
      },
      summary: 'Ticker Details v3',
      tags: ['reference:tickers:get'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ date: Type.Optional(Type.String({ format: 'date' })) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          break_even_price: Type.Optional(
                            Type.Number({
                              description:
                                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                            }),
                          ),
                          details: Type.Optional(
                            Type.Object(
                              {
                                contract_type: Type.Union(
                                  [
                                    Type.Literal('put'),
                                    Type.Literal('call'),
                                    Type.Literal('other'),
                                  ],
                                  {
                                    description:
                                      'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                                  },
                                ),
                                exercise_style: Type.Union(
                                  [
                                    Type.Literal('american'),
                                    Type.Literal('european'),
                                    Type.Literal('bermudan'),
                                  ],
                                  {
                                    description:
                                      'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                                  },
                                ),
                                expiration_date: Type.String({
                                  format: 'date',
                                  description:
                                    "The contract's expiration date in YYYY-MM-DD format.",
                                }),
                                shares_per_contract: Type.Number({
                                  description:
                                    'The number of shares per contract for this contract.',
                                }),
                                strike_price: Type.Number({
                                  description: 'The strike price of the option contract.',
                                }),
                              },
                              { description: 'The details for this contract.' },
                            ),
                          ),
                          error: Type.Optional(
                            Type.String({
                              description: 'The error while looking for this ticker.',
                            }),
                          ),
                          fmv: Type.Optional(
                            Type.Number({
                              description:
                                'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                            }),
                          ),
                          fmv_last_updated: Type.Optional(
                            Type.Integer({
                              description:
                                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                            }),
                          ),
                          greeks: Type.Optional(
                            Type.Object(
                              {
                                delta: Type.Number({
                                  description:
                                    "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                                }),
                                gamma: Type.Number({
                                  description:
                                    'The change in delta per $0.01 change in the price of the underlying asset.',
                                }),
                                theta: Type.Number({
                                  description: "The change in the option's price per day.",
                                }),
                                vega: Type.Number({
                                  description:
                                    "The change in the option's price per 1% increment in volatility.",
                                }),
                              },
                              {
                                description:
                                  'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                              },
                            ),
                          ),
                          implied_volatility: Type.Optional(
                            Type.Number({
                              description:
                                "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                            }),
                          ),
                          last_minute: Type.Optional(
                            Type.Object(
                              {
                                close: Type.Number({
                                  description: 'The closing value for the minute aggreate.',
                                }),
                                decimal_volume: Type.Optional(
                                  Type.String({
                                    description:
                                      'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                                  }),
                                ),
                                high: Type.Number({
                                  description: 'The highest value for the minute aggregate.',
                                }),
                                low: Type.Number({
                                  description: 'The lowest value for the minute aggregate.',
                                }),
                                open: Type.Number({
                                  description: 'The open value for the minute aggregate.',
                                }),
                                transactions: Type.Integer({
                                  description:
                                    'The number of transactions that took place within the minute aggregate.',
                                }),
                                volume: Type.Number({
                                  description: 'The trading volume for the minute aggregate.',
                                }),
                                vwap: Type.Number({
                                  description:
                                    'The trading volume weighted average price for the minute aggregate.',
                                }),
                              },
                              { description: 'The most recent minute aggregate for this stock.' },
                            ),
                          ),
                          last_quote: Type.Optional(
                            Type.Object(
                              {
                                ask: Type.Number({ description: 'The ask price.' }),
                                ask_exchange: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                  }),
                                ),
                                ask_size: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
                                  }),
                                ),
                                bid: Type.Number({ description: 'The bid price.' }),
                                bid_exchange: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                  }),
                                ),
                                bid_size: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
                                  }),
                                ),
                                last_updated: Type.Integer({
                                  description:
                                    'The nanosecond timestamp of when this information was updated.',
                                }),
                                midpoint: Type.Optional(
                                  Type.Number({
                                    description: 'The average of the bid and ask price.',
                                  }),
                                ),
                                timeframe: Type.Union(
                                  [Type.Literal('DELAYED'), Type.Literal('REAL-TIME')],
                                  { description: 'The time relevance of the data.' },
                                ),
                              },
                              {
                                description:
                                  'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                              },
                            ),
                          ),
                          last_trade: Type.Optional(
                            Type.Object(
                              {
                                conditions: Type.Optional(
                                  Type.Array(Type.Integer({ description: 'The condition code.' }), {
                                    description:
                                      'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
                                  }),
                                ),
                                decimal_size: Type.Optional(
                                  Type.String({
                                    description:
                                      'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
                                  }),
                                ),
                                exchange: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                  }),
                                ),
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
                                  }),
                                ),
                                last_updated: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The nanosecond timestamp of when this information was updated.',
                                  }),
                                ),
                                participant_timestamp: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                                  }),
                                ),
                                price: Type.Number({
                                  description:
                                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                                }),
                                sip_timestamp: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                                  }),
                                ),
                                size: Type.Integer({
                                  description: 'The size of a trade (also known as volume).',
                                }),
                                timeframe: Type.Optional(
                                  Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                                    description: 'The time relevance of the data.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'The most recent quote for this contract. This is only returned if your current plan includes trades.',
                              },
                            ),
                          ),
                          last_updated: Type.Optional(
                            Type.Integer({
                              description:
                                'The nanosecond timestamp of when this information was updated.',
                            }),
                          ),
                          market_status: Type.Optional(
                            Type.String({
                              description:
                                'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
                            }),
                          ),
                          message: Type.Optional(
                            Type.String({
                              description: 'The error message while looking for this ticker.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The name of this contract.' }),
                          ),
                          open_interest: Type.Optional(
                            Type.Number({
                              description:
                                'The quantity of this contract held at the end of the last trading day.',
                            }),
                          ),
                          session: Type.Optional(
                            Type.Object(
                              {
                                change: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The value of the price change for the asset from the previous trading day.',
                                  }),
                                ),
                                change_percent: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The percent of the price change for the asset from the previous trading day.',
                                  }),
                                ),
                                close: Type.Optional(
                                  Type.Number({
                                    description: 'The closing price of the asset for the day.',
                                  }),
                                ),
                                decimal_volume: Type.Optional(
                                  Type.String({
                                    description:
                                      'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
                                  }),
                                ),
                                early_trading_change: Type.Optional(
                                  Type.Number({
                                    description:
                                      "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
                                  }),
                                ),
                                early_trading_change_percent: Type.Optional(
                                  Type.Number({
                                    description:
                                      "Today's early trading change as a percentage of `previous_close`.",
                                  }),
                                ),
                                high: Type.Optional(
                                  Type.Number({
                                    description: 'The highest price of the asset for the day.',
                                  }),
                                ),
                                last_updated: Type.Optional(
                                  Type.Integer({
                                    description:
                                      "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
                                  }),
                                ),
                                late_trading_change: Type.Optional(
                                  Type.Number({
                                    description:
                                      "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
                                  }),
                                ),
                                late_trading_change_percent: Type.Optional(
                                  Type.Number({
                                    description:
                                      "Today's late trading change as a percentage of today's `close`.",
                                  }),
                                ),
                                low: Type.Optional(
                                  Type.Number({
                                    description: 'The lowest price of the asset for the day.',
                                  }),
                                ),
                                open: Type.Optional(
                                  Type.Number({
                                    description: 'The open price of the asset for the day.',
                                  }),
                                ),
                                overnight_trading_change: Type.Optional(
                                  Type.Number({
                                    description:
                                      "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
                                  }),
                                ),
                                overnight_trading_change_percent: Type.Optional(
                                  Type.Number({
                                    description:
                                      "Today's overnight trading change as a percentage of `previous_close`.",
                                  }),
                                ),
                                previous_close: Type.Optional(
                                  Type.Number({
                                    description:
                                      "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
                                  }),
                                ),
                                price: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The price of the most recent trade or bid price for this asset.',
                                  }),
                                ),
                                regular_trading_change: Type.Optional(
                                  Type.Number({
                                    description:
                                      "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
                                  }),
                                ),
                                regular_trading_change_percent: Type.Optional(
                                  Type.Number({
                                    description:
                                      "Today's regular trading change as a percentage of `previous_close`.",
                                  }),
                                ),
                                volume: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
                                  }),
                                ),
                                vwap: Type.Optional(
                                  Type.Number({
                                    description:
                                      "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
                                  }),
                                ),
                              },
                              {
                                description:
                                  "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
                              },
                            ),
                          ),
                          ticker: Type.String({ description: 'The ticker symbol for the asset.' }),
                          timeframe: Type.Optional(
                            Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                              description: 'The time relevance of the data.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('stocks'),
                                Type.Literal('options'),
                                Type.Literal('fx'),
                                Type.Literal('crypto'),
                                Type.Literal('indices'),
                              ],
                              { description: 'The asset class for this ticker.' },
                            ),
                          ),
                          underlying_asset: Type.Optional(
                            Type.Object(
                              {
                                change_to_break_even: Type.Number({
                                  description:
                                    'The change in price for the contract to break even.',
                                }),
                                last_updated: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The nanosecond timestamp of when this information was updated.',
                                  }),
                                ),
                                price: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                                  }),
                                ),
                                ticker: Type.String({
                                  description:
                                    "The ticker symbol for the contract's underlying asset.",
                                }),
                                timeframe: Type.Optional(
                                  Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                                    description: 'The time relevance of the data.',
                                  }),
                                ),
                                value: Type.Optional(
                                  Type.Number({
                                    description: 'The value of the underlying index.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                              },
                            ),
                          ),
                          value: Type.Optional(Type.Number({ description: 'Value of Index.' })),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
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
      toStandardSchemaV1(
        Type.Object({
          ticker: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('stocks'),
              Type.Literal('options'),
              Type.Literal('crypto'),
              Type.Literal('fx'),
              Type.Literal('indices'),
            ]),
          ),
          'ticker.gte': Type.Optional(Type.String()),
          'ticker.gt': Type.Optional(Type.String()),
          'ticker.lte': Type.Optional(Type.String()),
          'ticker.lt': Type.Optional(Type.String()),
          'ticker.any_of': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('ticker', { examples: ['ticker'], default: 'ticker' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error: Type.Optional(
                            Type.String({
                              description: 'The error while looking for this ticker.',
                            }),
                          ),
                          last_updated: Type.Optional(
                            Type.Integer({
                              description:
                                'The nanosecond timestamp of when this information was updated.',
                            }),
                          ),
                          market_status: Type.Optional(
                            Type.String({
                              description:
                                'The market status for the market that trades this ticker.',
                            }),
                          ),
                          message: Type.Optional(
                            Type.String({
                              description: 'The error message while looking for this ticker.',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of Index.' })),
                          session: Type.Optional(
                            Type.Object(
                              {
                                change: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The value of the change for the index from the previous trading day.',
                                  }),
                                ),
                                change_percent: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The percent of the change for the index from the previous trading day.',
                                  }),
                                ),
                                close: Type.Optional(
                                  Type.Number({
                                    description: 'The closing value for the index of the day.',
                                  }),
                                ),
                                high: Type.Optional(
                                  Type.Number({
                                    description: 'The highest value for the index of the day.',
                                  }),
                                ),
                                low: Type.Optional(
                                  Type.Number({
                                    description: 'The lowest value for the index of the day.',
                                  }),
                                ),
                                open: Type.Optional(
                                  Type.Number({
                                    description: 'The open value for the index of the day.',
                                  }),
                                ),
                                previous_close: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The closing value for the index of previous trading day.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
                              },
                            ),
                          ),
                          ticker: Type.String({ description: 'Ticker of asset queried.' }),
                          timeframe: Type.Optional(
                            Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                              description: 'The time relevance of the data.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Literal('indices', { description: 'The indices market.' }),
                          ),
                          value: Type.Optional(Type.Number({ description: 'Value of Index.' })),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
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
      toStandardSchemaV1(
        Type.Object({
          'ticker.any_of': Type.Optional(Type.String()),
          ticker: Type.Optional(Type.String()),
          'ticker.gte': Type.Optional(Type.String()),
          'ticker.gt': Type.Optional(Type.String()),
          'ticker.lte': Type.Optional(Type.String()),
          'ticker.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('ticker', { examples: ['ticker'], default: 'ticker' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            break_even_price: Type.Number({
                              description:
                                'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                            }),
                            day: Type.Object(
                              {
                                change: Type.Number({
                                  description:
                                    'The value of the price change for the contract from the previous trading day.',
                                }),
                                change_percent: Type.Number({
                                  description:
                                    'The percent of the price change for the contract from the previous trading day.',
                                }),
                                close: Type.Number({
                                  description: 'The closing price for the contract of the day.',
                                }),
                                high: Type.Number({
                                  description: 'The highest price for the contract of the day.',
                                }),
                                last_updated: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The nanosecond timestamp of when this information was updated.',
                                  }),
                                ),
                                low: Type.Number({
                                  description: 'The lowest price for the contract of the day.',
                                }),
                                open: Type.Number({
                                  description: 'The open price for the contract of the day.',
                                }),
                                previous_close: Type.Number({
                                  description:
                                    'The closing price for the contract of previous trading day.',
                                }),
                                volume: Type.Number({
                                  description: 'The trading volume for the contract of the day.',
                                }),
                                vwap: Type.Number({
                                  description:
                                    'The trading volume weighted average price for the contract of the day.',
                                }),
                              },
                              { description: 'The most recent daily bar for this contract.' },
                            ),
                            details: Type.Object(
                              {
                                contract_type: Type.Union(
                                  [
                                    Type.Literal('put'),
                                    Type.Literal('call'),
                                    Type.Literal('other'),
                                  ],
                                  {
                                    description:
                                      'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                                  },
                                ),
                                exercise_style: Type.Union(
                                  [
                                    Type.Literal('american'),
                                    Type.Literal('european'),
                                    Type.Literal('bermudan'),
                                  ],
                                  {
                                    description:
                                      'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                                  },
                                ),
                                expiration_date: Type.String({
                                  format: 'date',
                                  description:
                                    "The contract's expiration date in YYYY-MM-DD format.",
                                }),
                                shares_per_contract: Type.Number({
                                  description:
                                    'The number of shares per contract for this contract.',
                                }),
                                strike_price: Type.Number({
                                  description: 'The strike price of the option contract.',
                                }),
                                ticker: Type.String({
                                  description: 'The ticker symbol for the asset.',
                                }),
                              },
                              { description: 'The details for this contract.' },
                            ),
                            fmv: Type.Optional(
                              Type.Number({
                                description:
                                  'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                              }),
                            ),
                            fmv_last_updated: Type.Optional(
                              Type.Integer({
                                description:
                                  'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                              }),
                            ),
                            greeks: Type.Optional(
                              Type.Object(
                                {
                                  delta: Type.Number({
                                    description:
                                      "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                                  }),
                                  gamma: Type.Number({
                                    description:
                                      'The change in delta per $0.01 change in the price of the underlying asset.',
                                  }),
                                  theta: Type.Number({
                                    description: "The change in the option's price per day.",
                                  }),
                                  vega: Type.Number({
                                    description:
                                      "The change in the option's price per 1% increment in volatility.",
                                  }),
                                },
                                {
                                  description:
                                    'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                                },
                              ),
                            ),
                            implied_volatility: Type.Optional(
                              Type.Number({
                                description:
                                  "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                              }),
                            ),
                            last_quote: Type.Object(
                              {
                                ask: Type.Number({ description: 'The ask price.' }),
                                ask_exchange: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                  }),
                                ),
                                ask_size: Type.Number({ description: 'The ask size.' }),
                                bid: Type.Number({ description: 'The bid price.' }),
                                bid_exchange: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                  }),
                                ),
                                bid_size: Type.Number({ description: 'The bid size.' }),
                                last_updated: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The nanosecond timestamp of when this information was updated.',
                                  }),
                                ),
                                midpoint: Type.Number({
                                  description: 'The average of the bid and ask price.',
                                }),
                                timeframe: Type.Optional(
                                  Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                                    description: 'The time relevance of the data.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                              },
                            ),
                            last_trade: Type.Optional(
                              Type.Object(
                                {
                                  conditions: Type.Optional(
                                    Type.Array(
                                      Type.Integer({ description: 'The condition code.' }),
                                      {
                                        description:
                                          'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                                      },
                                    ),
                                  ),
                                  exchange: Type.Integer({
                                    description:
                                      'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                  }),
                                  price: Type.Number({
                                    description:
                                      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                                  }),
                                  sip_timestamp: Type.Integer({
                                    description:
                                      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                                  }),
                                  size: Type.Integer({
                                    description: 'The size of a trade (also known as volume).',
                                  }),
                                  timeframe: Type.Optional(
                                    Type.Union(
                                      [Type.Literal('DELAYED'), Type.Literal('REAL-TIME')],
                                      { description: 'The time relevance of the data.' },
                                    ),
                                  ),
                                },
                                {
                                  description:
                                    'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                                },
                              ),
                            ),
                            open_interest: Type.Number({
                              description:
                                'The quantity of this contract held at the end of the last trading day.',
                            }),
                            underlying_asset: Type.Object(
                              {
                                change_to_break_even: Type.Number({
                                  description:
                                    'The change in price for the contract to break even.',
                                }),
                                last_updated: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The nanosecond timestamp of when this information was updated.',
                                  }),
                                ),
                                price: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                                  }),
                                ),
                                ticker: Type.String({
                                  description:
                                    "The ticker symbol for the contract's underlying asset.",
                                }),
                                timeframe: Type.Optional(
                                  Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                                    description: 'The time relevance of the data.',
                                  }),
                                ),
                                value: Type.Optional(
                                  Type.Number({
                                    description: 'The value of the underlying index.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                              },
                            ),
                          },
                          {
                            description:
                              'Contains the requested snapshot data for the specified contract.',
                          },
                        ),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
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
    validator('param', toStandardSchemaV1(Type.Object({ underlyingAsset: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          strike_price: Type.Optional(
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
          expiration_date: Type.Optional(Type.String()),
          contract_type: Type.Optional(Type.Union([Type.Literal('call'), Type.Literal('put')])),
          'strike_price.gte': Type.Optional(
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
          'strike_price.gt': Type.Optional(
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
          'strike_price.lte': Type.Optional(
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
          'strike_price.lt': Type.Optional(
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
          'expiration_date.gte': Type.Optional(Type.String()),
          'expiration_date.gt': Type.Optional(Type.String()),
          'expiration_date.lte': Type.Optional(Type.String()),
          'expiration_date.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('ticker'),
                Type.Literal('expiration_date'),
                Type.Literal('strike_price'),
              ],
              { examples: ['ticker'], default: 'ticker' },
            ),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Optional(
                      Type.Object(
                        {
                          break_even_price: Type.Number({
                            description:
                              'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
                          }),
                          day: Type.Object(
                            {
                              change: Type.Number({
                                description:
                                  'The value of the price change for the contract from the previous trading day.',
                              }),
                              change_percent: Type.Number({
                                description:
                                  'The percent of the price change for the contract from the previous trading day.',
                              }),
                              close: Type.Number({
                                description: 'The closing price for the contract of the day.',
                              }),
                              high: Type.Number({
                                description: 'The highest price for the contract of the day.',
                              }),
                              last_updated: Type.Optional(
                                Type.Integer({
                                  description:
                                    'The nanosecond timestamp of when this information was updated.',
                                }),
                              ),
                              low: Type.Number({
                                description: 'The lowest price for the contract of the day.',
                              }),
                              open: Type.Number({
                                description: 'The open price for the contract of the day.',
                              }),
                              previous_close: Type.Number({
                                description:
                                  'The closing price for the contract of previous trading day.',
                              }),
                              volume: Type.Number({
                                description: 'The trading volume for the contract of the day.',
                              }),
                              vwap: Type.Number({
                                description:
                                  'The trading volume weighted average price for the contract of the day.',
                              }),
                            },
                            { description: 'The most recent daily bar for this contract.' },
                          ),
                          details: Type.Object(
                            {
                              contract_type: Type.Union(
                                [Type.Literal('put'), Type.Literal('call'), Type.Literal('other')],
                                {
                                  description:
                                    'The type of contract. Can be "put", "call", or in some rare cases, "other".',
                                },
                              ),
                              exercise_style: Type.Union(
                                [
                                  Type.Literal('american'),
                                  Type.Literal('european'),
                                  Type.Literal('bermudan'),
                                ],
                                {
                                  description:
                                    'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
                                },
                              ),
                              expiration_date: Type.String({
                                format: 'date',
                                description: "The contract's expiration date in YYYY-MM-DD format.",
                              }),
                              shares_per_contract: Type.Number({
                                description: 'The number of shares per contract for this contract.',
                              }),
                              strike_price: Type.Number({
                                description: 'The strike price of the option contract.',
                              }),
                              ticker: Type.String({
                                description: 'The ticker symbol for the asset.',
                              }),
                            },
                            { description: 'The details for this contract.' },
                          ),
                          fmv: Type.Optional(
                            Type.Number({
                              description:
                                'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
                            }),
                          ),
                          fmv_last_updated: Type.Optional(
                            Type.Integer({
                              description:
                                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
                            }),
                          ),
                          greeks: Type.Optional(
                            Type.Object(
                              {
                                delta: Type.Number({
                                  description:
                                    "The change in the option's price per $0.01 increment in the price of the underlying asset.",
                                }),
                                gamma: Type.Number({
                                  description:
                                    'The change in delta per $0.01 change in the price of the underlying asset.',
                                }),
                                theta: Type.Number({
                                  description: "The change in the option's price per day.",
                                }),
                                vega: Type.Number({
                                  description:
                                    "The change in the option's price per 1% increment in volatility.",
                                }),
                              },
                              {
                                description:
                                  'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
                              },
                            ),
                          ),
                          implied_volatility: Type.Optional(
                            Type.Number({
                              description:
                                "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
                            }),
                          ),
                          last_quote: Type.Object(
                            {
                              ask: Type.Number({ description: 'The ask price.' }),
                              ask_exchange: Type.Optional(
                                Type.Number({
                                  description:
                                    'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                }),
                              ),
                              ask_size: Type.Number({ description: 'The ask size.' }),
                              bid: Type.Number({ description: 'The bid price.' }),
                              bid_exchange: Type.Optional(
                                Type.Number({
                                  description:
                                    'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                }),
                              ),
                              bid_size: Type.Number({ description: 'The bid size.' }),
                              last_updated: Type.Optional(
                                Type.Integer({
                                  description:
                                    'The nanosecond timestamp of when this information was updated.',
                                }),
                              ),
                              midpoint: Type.Number({
                                description: 'The average of the bid and ask price.',
                              }),
                              timeframe: Type.Optional(
                                Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                                  description: 'The time relevance of the data.',
                                }),
                              ),
                            },
                            {
                              description:
                                'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
                            },
                          ),
                          last_trade: Type.Optional(
                            Type.Object(
                              {
                                conditions: Type.Optional(
                                  Type.Array(Type.Integer({ description: 'The condition code.' }), {
                                    description:
                                      'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                                  }),
                                ),
                                exchange: Type.Integer({
                                  description:
                                    'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                                }),
                                price: Type.Number({
                                  description:
                                    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                                }),
                                sip_timestamp: Type.Integer({
                                  description:
                                    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                                }),
                                size: Type.Integer({
                                  description: 'The size of a trade (also known as volume).',
                                }),
                                timeframe: Type.Optional(
                                  Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                                    description: 'The time relevance of the data.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'The most recent trade for this contract. This is only returned if your current plan includes trades.',
                              },
                            ),
                          ),
                          open_interest: Type.Number({
                            description:
                              'The quantity of this contract held at the end of the last trading day.',
                          }),
                          underlying_asset: Type.Object(
                            {
                              change_to_break_even: Type.Number({
                                description: 'The change in price for the contract to break even.',
                              }),
                              last_updated: Type.Optional(
                                Type.Integer({
                                  description:
                                    'The nanosecond timestamp of when this information was updated.',
                                }),
                              ),
                              price: Type.Optional(
                                Type.Number({
                                  description:
                                    'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
                                }),
                              ),
                              ticker: Type.String({
                                description:
                                  "The ticker symbol for the contract's underlying asset.",
                              }),
                              timeframe: Type.Optional(
                                Type.Union([Type.Literal('DELAYED'), Type.Literal('REAL-TIME')], {
                                  description: 'The time relevance of the data.',
                                }),
                              ),
                              value: Type.Optional(
                                Type.Number({ description: 'The value of the underlying index.' }),
                              ),
                            },
                            {
                              description:
                                'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
                            },
                          ),
                        },
                        {
                          description:
                            'Contains the requested snapshot data for the specified contract.',
                        },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ underlyingAsset: Type.String(), optionContract: Type.String() }),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          conditions: Type.Optional(
                            Type.Array(Type.Integer({ description: 'The condition code.' }), {
                              description:
                                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                            }),
                          ),
                          exchange: Type.Integer({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
                            }),
                          ),
                          participant_timestamp: Type.Optional(
                            Type.Integer({
                              description:
                                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                            }),
                          ),
                          price: Type.Number({
                            description:
                              'The price of the trade in the base currency of the crypto pair.',
                          }),
                          received_timestamp: Type.Optional(
                            Type.Integer({
                              description:
                                'The nanosecond accuracy timestamp of when the tick was received by Massive.',
                            }),
                          ),
                          size: Type.Number({
                            description: 'The size of a trade (also known as volume).',
                          }),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,id,participant_timestamp,price,received_timestamp,size\n1,1,191450340,1625097600103000000,35060,1625097600125000000,1.0434526\n2,1,191450341,1625097600368000000,35059.99,1625097600390000000,0.0058883\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['crypto:trades'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cryptoTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(Type.String()),
          'timestamp.gte': Type.Optional(Type.String()),
          'timestamp.gt': Type.Optional(Type.String()),
          'timestamp.lte': Type.Optional(Type.String()),
          'timestamp.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'desc',
            }),
          ),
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
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          conditions: Type.Optional(
                            Type.Array(Type.Integer({ description: 'The condition code.' }), {
                              description:
                                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                            }),
                          ),
                          correction: Type.Optional(
                            Type.Integer({ description: 'The trade correction indicator.' }),
                          ),
                          exchange: Type.Integer({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
                            }),
                          ),
                          participant_timestamp: Type.Optional(
                            Type.Integer({
                              description:
                                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
                            }),
                          ),
                          price: Type.Number({
                            description:
                              'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
                          }),
                          sequence_number: Type.Optional(
                            Type.Integer({
                              description:
                                'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
                            }),
                          ),
                          sip_timestamp: Type.Integer({
                            description:
                              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                          }),
                          size: Type.Number({
                            description: 'The size of a trade (also known as volume).',
                          }),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,participant_timestamp,price,sequence_number,sip_timestamp,size\n,46,1401715883806000000,6.91,1,1401715883806000000,1\n209,67,1401716547786000000,7.2,2,1401716547786000000,1\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['options:trades'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ optionsTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(Type.String()),
          'timestamp.gte': Type.Optional(Type.String()),
          'timestamp.gt': Type.Optional(Type.String()),
          'timestamp.lte': Type.Optional(Type.String()),
          'timestamp.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'desc',
            }),
          ),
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
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          conditions: Type.Optional(
                            Type.Array(Type.Integer({ description: 'The condition code.' }), {
                              description:
                                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                            }),
                          ),
                          correction: Type.Optional(
                            Type.Integer({ description: 'The trade correction indicator.' }),
                          ),
                          decimal_size: Type.String({
                            description:
                              'The size of the trade including the fractional component. This is represented as a decimal string.',
                          }),
                          exchange: Type.Integer({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                          id: Type.String({
                            description:
                              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
                          }),
                          participant_timestamp: Type.Optional(
                            Type.Integer({
                              description:
                                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
                            }),
                          ),
                          price: Type.Number({
                            description:
                              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                          }),
                          sequence_number: Type.Integer({
                            description:
                              'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
                          }),
                          sip_timestamp: Type.Integer({
                            description:
                              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                          }),
                          size: Type.Number({
                            description: 'The size of a trade (also known as volume).',
                          }),
                          tape: Type.Optional(
                            Type.Integer({
                              description:
                                'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
                            }),
                          ),
                          trf_id: Type.Optional(
                            Type.Integer({
                              description:
                                'The ID for the Trade Reporting Facility where the trade took place.',
                            }),
                          ),
                          trf_timestamp: Type.Optional(
                            Type.Integer({
                              description:
                                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
                            }),
                          ),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.String({ description: "The status of this request's response." }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,id,participant_timestamp,price,sequence_number,sip_timestamp,size,tape,decimal_size\n"12,41",11,1,1517562000015577088,171.55,1063,1517562000016036581,100,3,100.0\n"12,41",11,2,1517562000015577600,171.55,1064,1517562000016038175,100,3,100.0\n',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'A list of trades.',
        },
      },
      summary: 'Trades',
      tags: ['stocks:trades'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ stockTicker: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(Type.String()),
          'timestamp.gte': Type.Optional(Type.String()),
          'timestamp.gt': Type.Optional(Type.String()),
          'timestamp.lte': Type.Optional(Type.String()),
          'timestamp.lt': Type.Optional(Type.String()),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'desc',
            }),
          ),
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
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
