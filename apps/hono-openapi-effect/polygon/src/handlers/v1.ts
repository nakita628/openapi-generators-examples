import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/conversion/:from/:to',
    describeRoute({
      description:
        'Get currency conversions using the latest market conversion rates. Note than you can convert in both directions. For example USD to CAD or CAD to USD.',
      operationId: 'RealTimeCurrencyConversion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                converted: 73.14,
                from: 'AUD',
                initialAmount: 100,
                last: { ask: 1.3673344, bid: 1.3672596, exchange: 48, timestamp: 1605555313000 },
                request_id: 'a73a29dbcab4613eeaf48583d3baacf0',
                status: 'success',
                symbol: 'AUD/USD',
                to: 'USD',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    converted: Schema.Number.annotate({
                      description: 'The result of the conversion.',
                    }),
                    from: Schema.String.annotate({ description: 'The "from" currency symbol.' }),
                    initialAmount: Schema.Number.annotate({
                      description: 'The amount to convert.',
                    }),
                    last: Schema.optionalKey(
                      Schema.Struct({
                        ask: Schema.Number.annotate({ description: 'The ask price.' }),
                        bid: Schema.Number.annotate({ description: 'The bid price.' }),
                        exchange: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        }),
                        timestamp: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The Unix millisecond timestamp.',
                        }),
                      }).annotate({
                        description:
                          'Contains the requested quote data for the specified forex currency pair.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                    symbol: Schema.String.annotate({
                      description: 'The symbol pair that was evaluated from the request.',
                    }),
                    to: Schema.String.annotate({ description: 'The "to" currency symbol.' }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example: 'ask,bid,exchange,timestamp\n1.3673344,1.3672596,48,1605555313000\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description:
            'The last tick for this currency pair, plus the converted amount for the requested amount.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Real-time Currency Conversion',
      tags: ['fx:conversion'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/crypto/:from/:to/:date',
    describeRoute({
      description: 'Get historic trade ticks for a cryptocurrency pair.\n',
      operationId: 'DeprecatedGetHistoricCryptoTrades',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                day: '2020-10-14T00:00:00.000Z',
                map: { c: 'conditions', p: 'price', s: 'size', t: 'timestamp', x: 'exchange' },
                msLatency: 1,
                status: 'success',
                symbol: 'BTC-USD',
                ticks: [
                  { c: [2], p: 15482.89, s: 0.00188217, t: 1604880000067, x: 1 },
                  { c: [2], p: 15482.11, s: 0.00161739, t: 1604880000167, x: 1 },
                ],
                type: 'crypto',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description: "The status of this request's response.",
                  }).check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Struct({
                          day: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'The date that was evaluated from the request.',
                          }),
                          map: Schema.Struct({}).annotate({
                            description: 'A map for shortened result keys.',
                          }),
                          msLatency: Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The milliseconds of latency for the query results.',
                          }),
                          symbol: Schema.String.annotate({
                            description: 'The symbol pair that was evaluated from the request.',
                          }),
                          ticks: Schema.Array(
                            Schema.Struct({
                              c: Schema.Array(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'The condition code.',
                                }),
                              ).annotate({
                                description:
                                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                              }),
                              i: Schema.String.annotate({
                                description:
                                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                              }),
                              p: Schema.Number.annotate({
                                description:
                                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                              }),
                              s: Schema.Number.annotate({
                                description: 'The size of a trade (also known as volume).\n',
                              }),
                              t: Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'The Unix millisecond timestamp for the start of the aggregate window.',
                              }),
                              x: Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                              }),
                            }),
                          ),
                        }),
                      )(input),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'An array of crypto trade ticks.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Historic Crypto Trades',
      tags: ['crypto:trades'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/forex/:from/:to/:date',
    describeRoute({
      description: 'Get historic ticks for a forex currency pair.\n',
      operationId: 'DeprecatedGetHistoricForexQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                day: '2020-10-14',
                map: { ap: 'ask', bp: 'bid', t: 'timestamp' },
                msLatency: '0',
                pair: 'AUD/USD',
                status: 'success',
                ticks: [
                  { ap: 0.71703, bp: 0.71701, t: 1602633600000, x: 48 },
                  { ap: 0.71703, bp: 0.717, t: 1602633600000, x: 48 },
                  { ap: 0.71702, bp: 0.717, t: 1602633600000, x: 48 },
                ],
                type: 'forex',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      status: Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
                    }).fields,
                    ...Schema.Struct({
                      day: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({ description: 'The date that was evaluated from the request.' }),
                      map: Schema.Struct({}).annotate({
                        description: 'A map for shortened result keys.',
                      }),
                      msLatency: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The milliseconds of latency for the query results.',
                      }),
                      pair: Schema.String.annotate({
                        description: 'The currency pair that was evaluated from the request.',
                      }),
                      ticks: Schema.Array(
                        Schema.Struct({
                          a: Schema.Number.annotate({ description: 'The ask price.' }),
                          b: Schema.Number.annotate({ description: 'The bid price.' }),
                          t: Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The Unix millisecond timestamp for the start of the aggregate window.',
                          }),
                          x: Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                          }),
                        }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
          },
          description: 'An array of forex ticks',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Historic Forex Ticks',
      tags: ['fx:trades'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:cryptoTicker',
    describeRoute({
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'CryptoEMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/ema/X:BTCUSD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/X:BTCUSD/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 140.139 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the EMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nX:BTCUSD,55188.33773657,18970.3019,0,18816.66899332,19165.98,19333,18690,1664164800000,297389,,0,,0,0,0,0,0,false,1664164800000,19846.01135387188\nX:BTCUSD,4798.38258637,18914.0766,0,18928,18784.41,19184.3,18636,1664078400000,78936,,0,,0,0,0,0,0,false,1664078400000,19902.65703099573\nX:BTCUSD,4798.38258637,18914.0766,0,18928,18784.41,19184.3,18636,1664064000000,78936,,0,,0,0,0,0,0,false,1664064000000,19948.29976695474\nX:BTCUSD,15457.24362826,19317.486,0,19529.04,19475.84,19651.2772302,18846.67,1664409600000,191936,,0,,0,0,0,0,0,false,1664409600000,19751.714760699124\nX:BTCUSD,23180.93663313,19103.9189,0,19090,19416.20352522,19791,18461,1664337600000,225076,,0,,0,0,0,0,0,false,1664337600000,19762.974955013375\nX:BTCUSD,17479.00092209,19776.6697,0,19228.2,19141.78,20372.17374536,18821.55,1664251200000,183075,,0,,0,0,0,0,0,false,1664251200000,19791.86053850303\nX:BTCUSD,2868.09828007,19069.8521,0,19210.31,18925.87,19400,18805.1,1663992000000,58721,,0,,0,0,0,0,0,false,1663992000000,19995.805471728403\nX:BTCUSD,23180.93663313,19103.9189,0,19090,19416.20352522,19791,18461,1664323200000,225076,,0,,0,0,0,0,0,false,1664323200000,19777.128890923308\nX:BTCUSD,17479.00092209,19776.6697,0,19228.2,19141.78,20372.17374536,18821.55,1664236800000,183075,,0,,0,0,0,0,0,false,1664236800000,19818.394438033767\nX:BTCUSD,55188.33773657,18970.3019,0,18816.66899332,19165.98,19333,18690,1664150400000,297389,,0,,0,0,0,0,0,false,1664150400000,19873.767735662568\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Exponential Moving Average (EMA) data for each period.',
        },
      },
      summary: 'Exponential Moving Average (EMA)',
      tags: ['crypto:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:fxTicker',
    describeRoute({
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'ForexEMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/ema/C:USDAUD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/C:USDAUD/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 140.139 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the EMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nC:USDAUD,685,1.5537,0,1.5539533,1.5371372,1.5705737,1.5316281,1664323200000,685,,0,,0,0,0,0,0,false,1664323200000,1.4915199239999994\nC:USDAUD,550,1.5405,0,1.5298,1.54531,1.5526263,1.5298,1664164800000,550,,0,,0,0,0,0,0,false,1664164800000,1.4863299679999997\nC:USDAUD,10,1.5312,0,1.5324261,1.53107,1.5326375,1.5301,1664078400000,10,,0,,0,0,0,0,0,false,1664078400000,1.4826388699999997\nC:USDAUD,686,1.5442,0,1.53763,1.5404,1.5526022,1.537279,1664409600000,686,,0,,0,0,0,0,0,false,1664409600000,1.4942168479999998\nC:USDAUD,536,1.5459,0,1.5446162,1.5550165,1.5587,1.5364287,1664251200000,536,,0,,0,0,0,0,0,false,1664251200000,1.4900704799999993\nC:USDAUD,536,1.5459,0,1.5446162,1.5550165,1.5587,1.5364287,1664236800000,536,,0,,0,0,0,0,0,false,1664236800000,1.4882634499999994\nC:USDAUD,550,1.5405,0,1.5298,1.54531,1.5526263,1.5298,1664150400000,550,,0,,0,0,0,0,0,false,1664150400000,1.4845906159999998\nC:USDAUD,10,1.5312,0,1.5324261,1.53107,1.5326375,1.5301,1664064000000,10,,0,,0,0,0,0,0,false,1664064000000,1.4809719239999999\nC:USDAUD,1,1.5314,0,1.5313936,1.5313936,1.5313936,1.5313936,1663977600000,1,,0,,0,0,0,0,0,false,1663977600000,1.4794745239999998\nC:USDAUD,685,1.5537,0,1.5539533,1.5371372,1.5705737,1.5316281,1664337600000,685,,0,,0,0,0,0,0,false,1664337600000,1.4928357579999996\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Exponential Moving Average (EMA) data for each period.',
        },
      },
      summary: 'Exponential Moving Average (EMA)',
      tags: ['fx:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:indicesTicker',
    describeRoute({
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'IndicesEMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/ema/I:NDX?cursor=YWRqdXN0ZWQ9dHJ1ZSZhcD0lN0IlMjJ2JTIyJTNBMCUyQyUyMm8lMjIlM0EwJTJDJTIyYyUyMiUzQTE1MDg0Ljk5OTM4OTgyMDAzJTJDJTIyaCUyMiUzQTAlMkMlMjJsJTIyJTNBMCUyQyUyMnQlMjIlM0ExNjg3MjE5MjAwMDAwJTdEJmFzPSZleHBhbmRfdW5kZXJseWluZz1mYWxzZSZsaW1pdD0xJm9yZGVyPWRlc2Mmc2VyaWVzX3R5cGU9Y2xvc2UmdGltZXNwYW49ZGF5JnRpbWVzdGFtcC5sdD0xNjg3MjM3MjAwMDAwJndpbmRvdz01MA',
                request_id: 'b9201816341441eed663a90443c0623a',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/I:NDX/range/1/day/1678338000000/1687366449650?limit=226&sort=desc',
                  },
                  values: [{ timestamp: 1687237200000, value: 14452.002555459003 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the EMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Exponential Moving Average (EMA) data for each period.',
        },
      },
      summary: 'Exponential Moving Average (EMA)',
      tags: ['indices:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:optionsTicker',
    describeRoute({
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'OptionsEMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/ema/O:SPY241220P00720000?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/O:SPY241220P00720000/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 140.139 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the EMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value O:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649217600000,1,,0,,0,0,0,0,0,false,1649217600000,286.1730473491824 O:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649131200000,1,,0,,0,0,0,0,0,false,1649131200000,285.60990642465924 O:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649044800000,1,,0,,0,0,0,0,0,false,1649044800000,285.023780156278 O:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648785600000,1,,0,,0,0,0,0,0,false,1648785600000,284.4137303667383 O:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648526400000,1,,0,,0,0,0,0,0,false,1648526400000,282.43007426223943 O:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649304000000,1,,0,,0,0,0,0,0,false,1649304000000,286.7141043158811 O:SPY241220P00720000,2,270.49,0,270.49,270.49,270.49,270.49,1649390400000,1,,0,,0,0,0,0,0,false,1649390400000,286.0778649309446 O:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648699200000,1,,0,,0,0,0,0,0,false,1648699200000,283.77878058578887 O:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648612800000,1,,0,,0,0,0,0,0,false,1648612800000,283.11791448724966 O:SPY241220P00720000,3,277.8267,0,277.82,277.83,277.83,277.82,1649649600000,2,,0,,0,0,0,0,0,false,1649649600000,285.7544192473781',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Exponential Moving Average (EMA) data for each period.',
        },
      },
      summary: 'Exponential Moving Average (EMA)',
      tags: ['options:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:stockTicker',
    describeRoute({
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'EMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/ema/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 140.139 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the EMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nAAPL,8.1599225E+07,152.5505,0,149.31,154.48,154.56,149.1,1663560000000,671961,,0,,0,0,0,0,0,false,1663560000000,163.17972071441582\nAAPL,8.4461761E+07,152.1354,0,152.74,151.76,154.72,149.945,1664251200000,683781,,0,,0,0,0,0,0,false,1664251200000,160.92194334973746\nAAPL,9.3308449E+07,156.1877,0,157.34,153.72,158.61,153.6,1663732800000,712645,,0,,0,0,0,0,0,false,1663732800000,162.5721451116157\nAAPL,1.07691097E+08,156.1317,0,153.4,156.9,158.08,153.08,1663646400000,792177,,0,,0,0,0,0,0,false,1663646400000,162.93345715698777\nAAPL,9.6031641E+07,150.0222,0,151.19,150.43,151.47,148.56,1663905600000,766888,,0,,0,0,0,0,0,false,1663905600000,161.72552880161066\nAAPL,8.6651514E+07,152.5709,0,152.38,152.74,154.47,150.91,1663819200000,686866,,0,,0,0,0,0,0,false,1663819200000,162.18657079351314\nAAPL,1.64879031E+08,150.2387,0,151.21,150.7,151.35,148.37,1663300800000,850358,,0,,0,0,0,0,0,false,1663300800000,163.53481135582055\nAAPL,1.27842348E+08,142.9013,0,146.1,142.48,146.72,140.68,1664424000000,1061605,,0,,0,0,0,0,0,false,1664424000000,159.78118646009983\nAAPL,1.46755122E+08,147.599,0,147.64,149.84,150.6414,144.84,1664337600000,1140818,,0,,0,0,0,0,0,false,1664337600000,160.48735733602226\nAAPL,9.3339409E+07,151.5222,0,149.66,150.77,153.7701,149.64,1664164800000,747666,,0,,0,0,0,0,0,false,1664164800000,161.29590022115534\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Exponential Moving Average (EMA) data for each period.',
        },
      },
      summary: 'Exponential Moving Average (EMA)',
      tags: ['stocks:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:cryptoTicker',
    describeRoute({
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      operationId: 'CryptoMACD',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/macd/X:BTCUSD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/X:BTCUSD/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [
                    {
                      histogram: 38.3801666667,
                      signal: 106.9811666667,
                      timestamp: 1517562000016,
                      value: 145.3613333333,
                    },
                    {
                      histogram: 41.098859136,
                      signal: 102.7386283473,
                      timestamp: 1517562001016,
                      value: 143.8374874833,
                    },
                  ],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            histogram: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                              }),
                            ),
                            signal: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                              }),
                            ),
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                        }),
                      ),
                    }).annotate({ description: 'The results of the MACD indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value,signal,histogram\nX:BTCUSD,23180.93663313,19103.9189,0,19090,19416.20352522,19791,18461,1664323200000,225076,,0,,0,0,0,0,0,false,1664323200000,-200.79662915774315,-281.5009533935604,80.70432423581724\nX:BTCUSD,17479.00092209,19776.6697,0,19228.2,19141.78,20372.17374536,18821.55,1664236800000,183075,,0,,0,0,0,0,0,false,1664236800000,-264.55324270273195,-316.4388906203941,51.88564791766214\nX:BTCUSD,55188.33773657,18970.3019,0,18816.66899332,19165.98,19333,18690,1664150400000,297389,,0,,0,0,0,0,0,false,1664150400000,-317.75700272815084,-339.5909474061525,21.83394467800167\nX:BTCUSD,4798.38258637,18914.0766,0,18928,18784.41,19184.3,18636,1664078400000,78936,,0,,0,0,0,0,0,false,1664078400000,-350.23805379084297,-345.0494335756529,-5.188620215190042\nX:BTCUSD,4798.38258637,18914.0766,0,18928,18784.41,19184.3,18636,1664064000000,78936,,0,,0,0,0,0,0,false,1664064000000,-347.75055091027025,-343.7522785218554,-3.9982723884148754\nX:BTCUSD,2868.09828007,19069.8521,0,19210.31,18925.87,19400,18805.1,1663992000000,58721,,0,,0,0,0,0,0,false,1663992000000,-339.51740285673077,-342.7527104247516,3.2353075680208576\nX:BTCUSD,11337.77105153,19346.509,0,19527.23,19487.24,19640,18846.95,1664409600000,142239,,0,,0,0,0,0,0,false,1664409600000,-130.70646519456568,-232.81921860513586,102.11275341057018\nX:BTCUSD,23180.93663313,19103.9189,0,19090,19416.20352522,19791,18461,1664337600000,225076,,0,,0,0,0,0,0,false,1664337600000,-165.73322121465026,-258.3474069577784,92.61418574312813\nX:BTCUSD,17479.00092209,19776.6697,0,19228.2,19141.78,20372.17374536,18821.55,1664251200000,183075,,0,,0,0,0,0,0,false,1664251200000,-242.62960978099727,-301.6770344525147,59.04742467151743\nX:BTCUSD,55188.33773657,18970.3019,0,18816.66899332,19165.98,19333,18690,1664164800000,297389,,0,,0,0,0,0,0,false,1664164800000,-288.68772337443806,-329.4103025998096,40.72257922537153\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Moving Average Convergence/Divergence (MACD) data for each period.',
        },
      },
      summary: 'Moving Average Convergence/Divergence (MACD)',
      tags: ['crypto:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:fxTicker',
    describeRoute({
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      operationId: 'ForexMACD',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/macd/C:USDAUD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/C:USDAUD/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [
                    {
                      histogram: 38.3801666667,
                      signal: 106.9811666667,
                      timestamp: 1517562000016,
                      value: 145.3613333333,
                    },
                    {
                      histogram: 41.098859136,
                      signal: 102.7386283473,
                      timestamp: 1517562001016,
                      value: 143.8374874833,
                    },
                  ],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            histogram: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                              }),
                            ),
                            signal: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                              }),
                            ),
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                        }),
                      ),
                    }).annotate({ description: 'The results of the MACD indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value,signal,histogram\nC:USDAUD,687,1.5442,0,1.53763,1.5386983,1.5526022,1.537279,1664409600000,687,,0,,0,0,0,0,0,false,1664409600000,0.0160095063995076,0.016240853664654657,-0.0002313472651470569\nC:USDAUD,536,1.5459,0,1.5446162,1.5550165,1.5587,1.5364287,1664251200000,536,,0,,0,0,0,0,0,false,1664251200000,0.019060448457087098,0.015690709670065223,0.0033697387870218753\nC:USDAUD,550,1.5405,0,1.5298,1.54531,1.5526263,1.5298,1664164800000,550,,0,,0,0,0,0,0,false,1664164800000,0.017190795754692623,0.013971241529748895,0.003219554224943728\nC:USDAUD,1,1.5314,0,1.5313936,1.5313936,1.5313936,1.5313936,1663977600000,1,,0,,0,0,0,0,0,false,1663977600000,0.014349509127189686,0.010792069356789809,0.0035574397703998766\nC:USDAUD,685,1.5537,0,1.5539533,1.5371372,1.5705737,1.5316281,1664337600000,685,,0,,0,0,0,0,0,false,1664337600000,0.0169083298713677,0.016298690480941423,0.0006096393904262767\nC:USDAUD,685,1.5537,0,1.5539533,1.5371372,1.5705737,1.5316281,1664323200000,685,,0,,0,0,0,0,0,false,1664323200000,0.017968564486413374,0.016146280633334852,0.001822283853078522\nC:USDAUD,536,1.5459,0,1.5446162,1.5550165,1.5587,1.5364287,1664236800000,536,,0,,0,0,0,0,0,false,1664236800000,0.018356408747553177,0.014848274973309752,0.0035081337742434247\nC:USDAUD,550,1.5405,0,1.5298,1.54531,1.5526263,1.5298,1664150400000,550,,0,,0,0,0,0,0,false,1664150400000,0.016441299960100686,0.01316635297351296,0.0032749469865877255\nC:USDAUD,10,1.5312,0,1.5324261,1.53107,1.5326375,1.5301,1664078400000,10,,0,,0,0,0,0,0,false,1664078400000,0.015245524601038118,0.012347616226866026,0.002897908374172092\nC:USDAUD,10,1.5312,0,1.5324261,1.53107,1.5326375,1.5301,1664064000000,10,,0,,0,0,0,0,0,false,1664064000000,0.014947418239455779,0.011623139133323003,0.0033242791061327756\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Moving Average Convergence/Divergence (MACD) data for each period.',
        },
      },
      summary: 'Moving Average Convergence/Divergence (MACD)',
      tags: ['fx:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:indicesTicker',
    describeRoute({
      description:
        'Get moving average convergence/divergence (MACD) for a ticker symbol over a given time range.',
      operationId: 'IndicesMACD',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/macd/I:NDX?cursor=YWRqdXN0ZWQ9dHJ1ZSZhcD0lN0IlMjJ2JTIyJTNBMCUyQyUyMm8lMjIlM0EwJTJDJTIyYyUyMiUzQTE1MDg0Ljk5OTM4OTgyMDAzJTJDJTIyaCUyMiUzQTAlMkMlMjJsJTIyJTNBMCUyQyUyMnQlMjIlM0ExNjg3MTUwODAwMDAwJTdEJmFzPSZleHBhbmRfdW5kZXJseWluZz1mYWxzZSZsaW1pdD0yJmxvbmdfd2luZG93PTI2Jm9yZGVyPWRlc2Mmc2VyaWVzX3R5cGU9Y2xvc2Umc2hvcnRfd2luZG93PTEyJnNpZ25hbF93aW5kb3c9OSZ0aW1lc3Bhbj1kYXkmdGltZXN0YW1wLmx0PTE2ODcyMTkyMDAwMDA',
                request_id: '2eeda0be57e83cbc64cc8d1a74e84dbd',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/I:NDX/range/1/day/1678338000000/1687366537196?limit=121&sort=desc',
                  },
                  values: [
                    {
                      histogram: -4.7646219788108795,
                      signal: 220.7596784587801,
                      timestamp: 1687237200000,
                      value: 215.9950564799692,
                    },
                    {
                      histogram: 3.4518937661882205,
                      signal: 221.9508339534828,
                      timestamp: 1687219200000,
                      value: 225.40272771967102,
                    },
                  ],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            histogram: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                              }),
                            ),
                            signal: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                              }),
                            ),
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                        }),
                      ),
                    }).annotate({ description: 'The results of the MACD indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Moving Average Convergence/Divergence (MACD) data for each period.',
        },
      },
      summary: 'Moving Average Convergence/Divergence (MACD)',
      tags: ['indices:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:optionsTicker',
    describeRoute({
      description:
        'Get moving average convergence/divergence (MACD) for a ticker symbol over a given time range.',
      operationId: 'OptionsMACD',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/macd/O:SPY241220P00720000?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/O:SPY241220P00720000/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [
                    {
                      histogram: 38.3801666667,
                      signal: 106.9811666667,
                      timestamp: 1517562000016,
                      value: 145.3613333333,
                    },
                    {
                      histogram: 41.098859136,
                      signal: 102.7386283473,
                      timestamp: 1517562001016,
                      value: 143.8374874833,
                    },
                  ],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            histogram: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                              }),
                            ),
                            signal: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                              }),
                            ),
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                        }),
                      ),
                    }).annotate({ description: 'The results of the MACD indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value,signal,histogram\nO:SPY241220P00720000,3,277.8267,0,277.82,277.83,277.83,277.82,1649649600000,2,,0,,0,0,0,0,0,false,1649649600000,-0.05105556065990413,3.5771695836806834,-3.6282251443405875\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649304000000,1,,0,,0,0,0,0,0,false,1649304000000,4.047960862047148,5.247666286053219,-1.199705424006071\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648785600000,1,,0,,0,0,0,0,0,false,1648785600000,5.255380647906861,6.466477305754766,-1.2110966578479045\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648699200000,1,,0,,0,0,0,0,0,false,1648699200000,5.591072756938104,6.769251470216741,-1.178178713278637\nO:SPY241220P00720000,2,270.49,0,270.49,270.49,270.49,270.49,1649390400000,1,,0,,0,0,0,0,0,false,1649390400000,1.4304642046162712,4.48422586976583,-3.053761665149559\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649217600000,1,,0,,0,0,0,0,0,false,1649217600000,4.32835898317461,5.547592642054737,-1.2192336588801274\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649131200000,1,,0,,0,0,0,0,0,false,1649131200000,4.623290999840208,5.852401056774768,-1.2291100569345605\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649044800000,1,,0,,0,0,0,0,0,false,1649044800000,4.932483632022979,6.159678571008409,-1.2271949389854298\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648612800000,1,,0,,0,0,0,0,0,false,1648612800000,5.93821326327344,7.063796148536399,-1.1255828852629595\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648526400000,1,,0,,0,0,0,0,0,false,1648526400000,6.294916771166584,7.345191869852139,-1.050275098685555\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Moving Average Convergence/Divergence (MACD) data for each period.',
        },
      },
      summary: 'Moving Average Convergence/Divergence (MACD)',
      tags: ['options:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:stockTicker',
    describeRoute({
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      operationId: 'MACD',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/macd/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [
                    {
                      histogram: 38.3801666667,
                      signal: 106.9811666667,
                      timestamp: 1517562000016,
                      value: 145.3613333333,
                    },
                    {
                      histogram: 41.098859136,
                      signal: 102.7386283473,
                      timestamp: 1517562001016,
                      value: 143.8374874833,
                    },
                  ],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            histogram: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                              }),
                            ),
                            signal: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                              }),
                            ),
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
                        }),
                      ),
                    }).annotate({ description: 'The results of the MACD indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value,signal,histogram\nAAPL,1.27842348E+08,142.9013,0,146.1,142.48,146.72,140.68,1664424000000,1061605,,0,,0,0,0,0,0,false,1664424000000,-5.413804946923619,-3.8291158739479005,-1.5846890729757188\nAAPL,8.4461761E+07,152.1354,0,152.74,151.76,154.72,149.945,1664251200000,683781,,0,,0,0,0,0,0,false,1664251200000,-4.63165683097526,-3.098305244715017,-1.5333515862602427\nAAPL,9.3339409E+07,151.5222,0,149.66,150.77,153.7701,149.64,1664164800000,747666,,0,,0,0,0,0,0,false,1664164800000,-4.581291216131007,-2.7149673481499565,-1.86632386798105\nAAPL,9.3308449E+07,156.1877,0,157.34,153.72,158.61,153.6,1663732800000,712645,,0,,0,0,0,0,0,false,1663732800000,-3.6311474313744156,-1.1648824074663984,-2.4662650239080173\nAAPL,1.64879031E+08,150.2387,0,151.21,150.7,151.35,148.37,1663300800000,850358,,0,,0,0,0,0,0,false,1663300800000,-2.533545758578896,0.9308104167079131,-3.464356175286809\nAAPL,1.46755122E+08,147.599,0,147.64,149.84,150.6414,144.84,1664337600000,1140818,,0,,0,0,0,0,0,false,1664337600000,-4.771497049659786,-3.432943605703971,-1.3385534439558149\nAAPL,9.6031641E+07,150.0222,0,151.19,150.43,151.47,148.56,1663905600000,766888,,0,,0,0,0,0,0,false,1663905600000,-4.349569413677017,-2.2483863811546936,-2.1011830325223233\nAAPL,8.6651514E+07,152.5709,0,152.38,152.74,154.47,150.91,1663819200000,686866,,0,,0,0,0,0,0,false,1663819200000,-3.9559234852549707,-1.7230906230241128,-2.232832862230858\nAAPL,1.07691097E+08,156.1317,0,153.4,156.9,158.08,153.08,1663646400000,792177,,0,,0,0,0,0,0,false,1663646400000,-3.2635802145105117,-0.548316151489394,-2.7152640630211176\nAAPL,8.1599225E+07,152.5505,0,149.31,154.48,154.56,149.1,1663560000000,671961,,0,,0,0,0,0,0,false,1663560000000,-3.070742345502225,0.13049986426588545,-3.2012422097681106\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Moving Average Convergence/Divergence (MACD) data for each period.',
        },
      },
      summary: 'Moving Average Convergence/Divergence (MACD)',
      tags: ['stocks:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:cryptoTicker',
    describeRoute({
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'CryptoRSI',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/rsi/X:BTCUSD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/X:BTCUSD/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 82.19 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the RSI indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nX:BTCUSD,15457.24362826,19317.486,0,19529.04,19475.84,19651.2772302,18846.67,1664409600000,191936,,0,,0,0,0,0,0,false,1664409600000,52.040915721136884\nX:BTCUSD,17479.00092209,19776.6697,0,19228.2,19141.78,20372.17374536,18821.55,1664251200000,183075,,0,,0,0,0,0,0,false,1664251200000,44.813590401722564\nX:BTCUSD,17479.00092209,19776.6697,0,19228.2,19141.78,20372.17374536,18821.55,1664236800000,183075,,0,,0,0,0,0,0,false,1664236800000,44.813590401722564\nX:BTCUSD,55188.33773657,18970.3019,0,18816.66899332,19165.98,19333,18690,1664164800000,297389,,0,,0,0,0,0,0,false,1664164800000,45.22751170711286\nX:BTCUSD,55188.33773657,18970.3019,0,18816.66899332,19165.98,19333,18690,1664150400000,297389,,0,,0,0,0,0,0,false,1664150400000,45.22751170711286\nX:BTCUSD,4798.38258637,18914.0766,0,18928,18784.41,19184.3,18636,1664078400000,78936,,0,,0,0,0,0,0,false,1664078400000,37.361825384231004\nX:BTCUSD,4798.38258637,18914.0766,0,18928,18784.41,19184.3,18636,1664064000000,78936,,0,,0,0,0,0,0,false,1664064000000,37.361825384231004\nX:BTCUSD,23180.93663313,19103.9189,0,19090,19416.20352522,19791,18461,1664337600000,225076,,0,,0,0,0,0,0,false,1664337600000,50.74235333598462\nX:BTCUSD,23180.93663313,19103.9189,0,19090,19416.20352522,19791,18461,1664323200000,225076,,0,,0,0,0,0,0,false,1664323200000,50.74235333598462\nX:BTCUSD,2868.09828007,19069.8521,0,19210.31,18925.87,19400,18805.1,1663992000000,58721,,0,,0,0,0,0,0,false,1663992000000,39.159457782344376\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Relative strength index data for each period.',
        },
      },
      summary: 'Relative Strength Index (RSI)',
      tags: ['crypto:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:fxTicker',
    describeRoute({
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'ForexRSI',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/rsi/C:USDAUD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/C:USDAUD/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 82.19 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the RSI indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nC:USDAUD,686,1.5442,0,1.53763,1.5404,1.5526022,1.537279,1664409600000,686,,0,,0,0,0,0,0,false,1664409600000,65.97230488287764\nC:USDAUD,550,1.5405,0,1.5298,1.54531,1.5526263,1.5298,1664164800000,550,,0,,0,0,0,0,0,false,1664164800000,79.3273623194404\nC:USDAUD,550,1.5405,0,1.5298,1.54531,1.5526263,1.5298,1664150400000,550,,0,,0,0,0,0,0,false,1664150400000,79.32736231944038\nC:USDAUD,10,1.5312,0,1.5324261,1.53107,1.5326375,1.5301,1664064000000,10,,0,,0,0,0,0,0,false,1664064000000,74.64770184023104\nC:USDAUD,685,1.5537,0,1.5539533,1.5371372,1.5705737,1.5316281,1664337600000,685,,0,,0,0,0,0,0,false,1664337600000,64.43214811875563\nC:USDAUD,685,1.5537,0,1.5539533,1.5371372,1.5705737,1.5316281,1664323200000,685,,0,,0,0,0,0,0,false,1664323200000,64.43214811875563\nC:USDAUD,536,1.5459,0,1.5446162,1.5550165,1.5587,1.5364287,1664251200000,536,,0,,0,0,0,0,0,false,1664251200000,81.95981214984681\nC:USDAUD,536,1.5459,0,1.5446162,1.5550165,1.5587,1.5364287,1664236800000,536,,0,,0,0,0,0,0,false,1664236800000,81.95981214984683\nC:USDAUD,10,1.5312,0,1.5324261,1.53107,1.5326375,1.5301,1664078400000,10,,0,,0,0,0,0,0,false,1664078400000,74.64770184023104\nC:USDAUD,1,1.5314,0,1.5313936,1.5313936,1.5313936,1.5313936,1663977600000,1,,0,,0,0,0,0,0,false,1663977600000,74.98028072374902\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Relative strength index data for each period.',
        },
      },
      summary: 'Relative Strength Index (RSI)',
      tags: ['fx:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:indicesTicker',
    describeRoute({
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'IndicesRSI',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/rsi/I:NDX?cursor=YWRqdXN0ZWQ9dHJ1ZSZhcD0lN0IlMjJ2JTIyJTNBMCUyQyUyMm8lMjIlM0EwJTJDJTIyYyUyMiUzQTE1MDg0Ljk5OTM4OTgyMDAzJTJDJTIyaCUyMiUzQTAlMkMlMjJsJTIyJTNBMCUyQyUyMnQlMjIlM0ExNjg3MjE5MjAwMDAwJTdEJmFzPSZleHBhbmRfdW5kZXJseWluZz1mYWxzZSZsaW1pdD0xJm9yZGVyPWRlc2Mmc2VyaWVzX3R5cGU9Y2xvc2UmdGltZXNwYW49ZGF5JnRpbWVzdGFtcC5sdD0xNjg3MjM3MjAwMDAwJndpbmRvdz0xNA',
                request_id: '28a8417f521f98e1d08f6ed7d1fbcad3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/I:NDX/range/1/day/1678338000000/1687366658253?limit=66&sort=desc',
                  },
                  values: [{ timestamp: 1687237200000, value: 73.98019439047955 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the RSI indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Relative Strength Index (RSI) data for each period.',
        },
      },
      summary: 'Relative Strength Index (RSI)',
      tags: ['indices:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:optionsTicker',
    describeRoute({
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'OptionsRSI',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/rsi/O:SPY241220P00720000?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/O:SPY241220P00720000/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 82.19 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the RSI indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nO:SPY241220P00720000,3,277.8267,0,277.82,277.83,277.83,277.82,1649649600000,2,,0,,0,0,0,0,0,false,1649649600000,30.837887188419387\nO:SPY241220P00720000,2,270.49,0,270.49,270.49,270.49,270.49,1649390400000,1,,0,,0,0,0,0,0,false,1649390400000,15.546598157051605\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648785600000,1,,0,,0,0,0,0,0,false,1648785600000,88.61520575036505\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648699200000,1,,0,,0,0,0,0,0,false,1648699200000,88.61520575036505\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648612800000,1,,0,,0,0,0,0,0,false,1648612800000,88.61520575036505\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648526400000,1,,0,,0,0,0,0,0,false,1648526400000,88.61520575036505\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649304000000,1,,0,,0,0,0,0,0,false,1649304000000,88.61520575036505\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649217600000,1,,0,,0,0,0,0,0,false,1649217600000,88.61520575036505\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649131200000,1,,0,,0,0,0,0,0,false,1649131200000,88.61520575036505\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649044800000,1,,0,,0,0,0,0,0,false,1649044800000,88.61520575036505\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Relative Strength Index (RSI) data for each period.',
        },
      },
      summary: 'Relative Strength Index (RSI)',
      tags: ['options:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:stockTicker',
    describeRoute({
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'RSI',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/rsi/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 82.19 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the RSI indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nAAPL,1.27849501E+08,142.9012,0,146.1,142.48,146.72,140.68,1664424000000,1061692,,0,,0,0,0,0,0,false,1664424000000,23.065352237561996\nAAPL,1.46755122E+08,147.599,0,147.64,149.84,150.6414,144.84,1664337600000,1140818,,0,,0,0,0,0,0,false,1664337600000,29.877761913419718\nAAPL,9.3339409E+07,151.5222,0,149.66,150.77,153.7701,149.64,1664164800000,747666,,0,,0,0,0,0,0,false,1664164800000,29.58201330468151\nAAPL,8.1599225E+07,152.5505,0,149.31,154.48,154.56,149.1,1663560000000,671961,,0,,0,0,0,0,0,false,1663560000000,30.233508748331047\nAAPL,1.64879031E+08,150.2387,0,151.21,150.7,151.35,148.37,1663300800000,850358,,0,,0,0,0,0,0,false,1663300800000,19.857312489527956\nAAPL,8.4461761E+07,152.1354,0,152.74,151.76,154.72,149.945,1664251200000,683781,,0,,0,0,0,0,0,false,1664251200000,32.18008680069761\nAAPL,9.6031641E+07,150.0222,0,151.19,150.43,151.47,148.56,1663905600000,766888,,0,,0,0,0,0,0,false,1663905600000,28.71109953239781\nAAPL,8.6651514E+07,152.5709,0,152.38,152.74,154.47,150.91,1663819200000,686866,,0,,0,0,0,0,0,false,1663819200000,31.140902927103383\nAAPL,9.3308449E+07,156.1877,0,157.34,153.72,158.61,153.6,1663732800000,712645,,0,,0,0,0,0,0,false,1663732800000,32.21491128713248\nAAPL,1.07691097E+08,156.1317,0,153.4,156.9,158.08,153.08,1663646400000,792177,,0,,0,0,0,0,0,false,1663646400000,35.950871523070575\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Relative strength Index data for each period.',
        },
      },
      summary: 'Relative Strength Index (RSI)',
      tags: ['stocks:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:cryptoTicker',
    describeRoute({
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'CryptoSMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/sma/X:BTCUSD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    aggregates: [
                      {
                        c: 75.0875,
                        h: 75.15,
                        l: 73.7975,
                        n: 1,
                        o: 74.06,
                        t: 1577941200000,
                        v: 135647456,
                        vw: 74.6099,
                      },
                      {
                        c: 74.3575,
                        h: 75.145,
                        l: 74.125,
                        n: 1,
                        o: 74.2875,
                        t: 1578027600000,
                        v: 146535512,
                        vw: 74.7026,
                      },
                    ],
                    url: 'https://api.polygon.io/v2/aggs/ticker/X:BTCUSD/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 140.139 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the SMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nX:BTCUSD,55188.33773657,18970.3019,0,18816.66899332,19165.98,19333,18690,1664164800000,297389,,0,,0,0,0,0,0,false,1664164800000,19846.01135387188\nX:BTCUSD,4798.38258637,18914.0766,0,18928,18784.41,19184.3,18636,1664078400000,78936,,0,,0,0,0,0,0,false,1664078400000,19902.65703099573\nX:BTCUSD,4798.38258637,18914.0766,0,18928,18784.41,19184.3,18636,1664064000000,78936,,0,,0,0,0,0,0,false,1664064000000,19948.29976695474\nX:BTCUSD,15457.24362826,19317.486,0,19529.04,19475.84,19651.2772302,18846.67,1664409600000,191936,,0,,0,0,0,0,0,false,1664409600000,19751.714760699124\nX:BTCUSD,23180.93663313,19103.9189,0,19090,19416.20352522,19791,18461,1664337600000,225076,,0,,0,0,0,0,0,false,1664337600000,19762.974955013375\nX:BTCUSD,17479.00092209,19776.6697,0,19228.2,19141.78,20372.17374536,18821.55,1664251200000,183075,,0,,0,0,0,0,0,false,1664251200000,19791.86053850303\nX:BTCUSD,2868.09828007,19069.8521,0,19210.31,18925.87,19400,18805.1,1663992000000,58721,,0,,0,0,0,0,0,false,1663992000000,19995.805471728403\nX:BTCUSD,23180.93663313,19103.9189,0,19090,19416.20352522,19791,18461,1664323200000,225076,,0,,0,0,0,0,0,false,1664323200000,19777.128890923308\nX:BTCUSD,17479.00092209,19776.6697,0,19228.2,19141.78,20372.17374536,18821.55,1664236800000,183075,,0,,0,0,0,0,0,false,1664236800000,19818.394438033767\nX:BTCUSD,55188.33773657,18970.3019,0,18816.66899332,19165.98,19333,18690,1664150400000,297389,,0,,0,0,0,0,0,false,1664150400000,19873.767735662568\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Simple Moving Average (SMA) data for each period.',
        },
      },
      summary: 'Simple Moving Average (SMA)',
      tags: ['crypto:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:fxTicker',
    describeRoute({
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'ForexSMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/sma/C:USDAUD?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    aggregates: [
                      {
                        c: 75.0875,
                        h: 75.15,
                        l: 73.7975,
                        n: 1,
                        o: 74.06,
                        t: 1577941200000,
                        v: 135647456,
                        vw: 74.6099,
                      },
                      {
                        c: 74.3575,
                        h: 75.145,
                        l: 74.125,
                        n: 1,
                        o: 74.2875,
                        t: 1578027600000,
                        v: 146535512,
                        vw: 74.7026,
                      },
                    ],
                    url: 'https://api.polygon.io/v2/aggs/ticker/C:USDAUD/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 140.139 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the SMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nC:USDAUD,685,1.5537,0,1.5539533,1.5371372,1.5705737,1.5316281,1664323200000,685,,0,,0,0,0,0,0,false,1664323200000,1.4915199239999994\nC:USDAUD,550,1.5405,0,1.5298,1.54531,1.5526263,1.5298,1664164800000,550,,0,,0,0,0,0,0,false,1664164800000,1.4863299679999997\nC:USDAUD,10,1.5312,0,1.5324261,1.53107,1.5326375,1.5301,1664078400000,10,,0,,0,0,0,0,0,false,1664078400000,1.4826388699999997\nC:USDAUD,686,1.5442,0,1.53763,1.5404,1.5526022,1.537279,1664409600000,686,,0,,0,0,0,0,0,false,1664409600000,1.4942168479999998\nC:USDAUD,536,1.5459,0,1.5446162,1.5550165,1.5587,1.5364287,1664251200000,536,,0,,0,0,0,0,0,false,1664251200000,1.4900704799999993\nC:USDAUD,536,1.5459,0,1.5446162,1.5550165,1.5587,1.5364287,1664236800000,536,,0,,0,0,0,0,0,false,1664236800000,1.4882634499999994\nC:USDAUD,550,1.5405,0,1.5298,1.54531,1.5526263,1.5298,1664150400000,550,,0,,0,0,0,0,0,false,1664150400000,1.4845906159999998\nC:USDAUD,10,1.5312,0,1.5324261,1.53107,1.5326375,1.5301,1664064000000,10,,0,,0,0,0,0,0,false,1664064000000,1.4809719239999999\nC:USDAUD,1,1.5314,0,1.5313936,1.5313936,1.5313936,1.5313936,1663977600000,1,,0,,0,0,0,0,0,false,1663977600000,1.4794745239999998\nC:USDAUD,685,1.5537,0,1.5539533,1.5371372,1.5705737,1.5316281,1664337600000,685,,0,,0,0,0,0,0,false,1664337600000,1.4928357579999996\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Simple Moving Average (SMA) data for each period.',
        },
      },
      summary: 'Simple Moving Average (SMA)',
      tags: ['fx:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:indicesTicker',
    describeRoute({
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'IndicesSMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/sma/I:NDX?cursor=YWRqdXN0ZWQ9dHJ1ZSZhcD0lN0IlMjJ2JTIyJTNBMCUyQyUyMm8lMjIlM0EwJTJDJTIyYyUyMiUzQTE1MDg0Ljk5OTM4OTgyMDAzJTJDJTIyaCUyMiUzQTAlMkMlMjJsJTIyJTNBMCUyQyUyMnQlMjIlM0ExNjg3MjE5MjAwMDAwJTdEJmFzPSZleHBhbmRfdW5kZXJseWluZz1mYWxzZSZsaW1pdD0xJm9yZGVyPWRlc2Mmc2VyaWVzX3R5cGU9Y2xvc2UmdGltZXNwYW49ZGF5JnRpbWVzdGFtcC5sdD0xNjg3MjM3MjAwMDAwJndpbmRvdz01Mw',
                request_id: '4cae270008cb3f947e3f92c206e3888a',
                results: {
                  underlying: {
                    url: 'https://api.polygon.io/v2/aggs/ticker/I:NDX/range/1/day/1678338000000/1687366378997?limit=240&sort=desc',
                  },
                  values: [{ timestamp: 1687237200000, value: 14362.676417589264 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the SMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Simple Moving Average (SMA) data for each period.',
        },
      },
      summary: 'Simple Moving Average (SMA)',
      tags: ['indices:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:optionsTicker',
    describeRoute({
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'OptionsSMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/sma/O:SPY241220P00720000?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    aggregates: [
                      {
                        c: 75.0875,
                        h: 75.15,
                        l: 73.7975,
                        n: 1,
                        o: 74.06,
                        t: 1577941200000,
                        v: 135647456,
                        vw: 74.6099,
                      },
                      {
                        c: 74.3575,
                        h: 75.145,
                        l: 74.125,
                        n: 1,
                        o: 74.2875,
                        t: 1578027600000,
                        v: 146535512,
                        vw: 74.7026,
                      },
                    ],
                    url: 'https://api.polygon.io/v2/aggs/ticker/O:SPY241220P00720000/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 140.139 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the SMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649304000000,1,,0,,0,0,0,0,0,false,1649304000000,286.0121999999996\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649131200000,1,,0,,0,0,0,0,0,false,1649131200000,284.61099999999965\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648699200000,1,,0,,0,0,0,0,0,false,1648699200000,282.50919999999974\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648612800000,1,,0,,0,0,0,0,0,false,1648612800000,281.80859999999973\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648526400000,1,,0,,0,0,0,0,0,false,1648526400000,281.1079999999998\nO:SPY241220P00720000,3,277.8267,0,277.82,277.83,277.83,277.82,1649649600000,2,,0,,0,0,0,0,0,false,1649649600000,285.4949999999996\nO:SPY241220P00720000,2,270.49,0,270.49,270.49,270.49,270.49,1649390400000,1,,0,,0,0,0,0,0,false,1649390400000,285.6801999999996\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649217600000,1,,0,,0,0,0,0,0,false,1649217600000,285.31159999999966\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1649044800000,1,,0,,0,0,0,0,0,false,1649044800000,283.9103999999997\nO:SPY241220P00720000,1,299.97,0,299.97,299.97,299.97,299.97,1648785600000,1,,0,,0,0,0,0,0,false,1648785600000,283.2097999999997\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Simple Moving Average (SMA) data for each period.',
        },
      },
      summary: 'Simple Moving Average (SMA)',
      tags: ['options:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:stockTicker',
    describeRoute({
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'SMA',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/v1/indicators/sma/AAPL?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: 'a47d1beb8c11b6ae897ab76cdbbf35a3',
                results: {
                  underlying: {
                    aggregates: [
                      {
                        c: 75.0875,
                        h: 75.15,
                        l: 73.7975,
                        n: 1,
                        o: 74.06,
                        t: 1577941200000,
                        v: 135647456,
                        vw: 74.6099,
                      },
                      {
                        c: 74.3575,
                        h: 75.145,
                        l: 74.125,
                        n: 1,
                        o: 74.2875,
                        t: 1578027600000,
                        v: 146535512,
                        vw: 74.7026,
                      },
                    ],
                    url: 'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/day/2003-01-01/2022-07-25',
                  },
                  values: [{ timestamp: 1517562000016, value: 140.139 }],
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
                    results: Schema.Struct({
                      underlying: Schema.optionalKey(
                        Schema.Struct({
                          aggregates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                c: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The close price for the symbol in the given time period.',
                                }),
                                h: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The highest price for the symbol in the given time period.',
                                }),
                                l: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The lowest price for the symbol in the given time period.',
                                }),
                                n: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of transactions in the aggregate window.',
                                }),
                                o: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The open price for the symbol in the given time period.',
                                }),
                                otc: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                                  }),
                                ),
                                t: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The Unix Msec timestamp for the start of the aggregate window.',
                                }),
                                v: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'The trading volume of the symbol in the given time period.',
                                }),
                                vw: Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: 'The volume weighted average price.' }),
                              }),
                            ).annotate({
                              description:
                                'The array of aggregates used in the calculation of this indicator.',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The URL which can be used to request the underlying aggregates used in this request.',
                            }),
                          ),
                        }).annotate({ description: 'The underlying aggregates used.' }),
                      ),
                      values: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                                    'The Unix Msec timestamp from the last aggregate used in this calculation.',
                                }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ).annotate({
                                description:
                                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Timestamp or indicator value.' }),
                      ),
                    }).annotate({ description: 'The results of the SMA indicator calculation.' }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'aggregate_T,aggregate_v,aggregate_vw,aggregate_a,aggregate_o,aggregate_c,aggregate_h,aggregate_l,aggregate_t,aggregate_n,aggregate_m,aggregate_x,aggregate_g,aggregate_op,aggregate_z,aggregate_av,aggregate_s,aggregate_e,aggregate_otc,timestamp,value\nAAPL,1.27849501E+08,142.9012,0,146.1,142.48,146.72,140.68,1664424000000,1061692,,0,,0,0,0,0,0,false,1664424000000,164.19240000000005\nAAPL,1.46755122E+08,147.599,0,147.64,149.84,150.6414,144.84,1664337600000,1140818,,0,,0,0,0,0,0,false,1664337600000,164.40360000000007\nAAPL,8.4461761E+07,152.1354,0,152.74,151.76,154.72,149.945,1664251200000,683781,,0,,0,0,0,0,0,false,1664251200000,164.42680000000007\nAAPL,9.3339409E+07,151.5222,0,149.66,150.77,153.7701,149.64,1664164800000,747666,,0,,0,0,0,0,0,false,1664164800000,164.33300000000006\nAAPL,9.3308449E+07,156.1877,0,157.34,153.72,158.61,153.6,1663732800000,712645,,0,,0,0,0,0,0,false,1663732800000,164.13680000000005\nAAPL,9.6031641E+07,150.0222,0,151.19,150.43,151.47,148.56,1663905600000,766888,,0,,0,0,0,0,0,false,1663905600000,164.32100000000005\nAAPL,8.6651514E+07,152.5709,0,152.38,152.74,154.47,150.91,1663819200000,686866,,0,,0,0,0,0,0,false,1663819200000,164.28180000000003\nAAPL,1.07691097E+08,156.1317,0,153.4,156.9,158.08,153.08,1663646400000,792177,,0,,0,0,0,0,0,false,1663646400000,163.97960000000006\nAAPL,8.1599225E+07,152.5505,0,149.31,154.48,154.56,149.1,1663560000000,671961,,0,,0,0,0,0,0,false,1663560000000,163.73900000000006\nAAPL,1.64879031E+08,150.2387,0,151.21,150.7,151.35,148.37,1663300800000,850358,,0,,0,0,0,0,0,false,1663300800000,163.59020000000007\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Simple Moving Average (SMA) data for each period.',
        },
      },
      summary: 'Simple Moving Average (SMA)',
      tags: ['stocks:aggregates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last/crypto/:from/:to',
    describeRoute({
      description: 'Get the last trade tick for a cryptocurrency pair.',
      operationId: 'LastTradeCrypto',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                last: {
                  conditions: [1],
                  exchange: 4,
                  price: 16835.42,
                  size: 0.006909,
                  timestamp: 1605560885027,
                },
                request_id: 'd2d779df015fe2b7fbb8e58366610ef7',
                status: 'success',
                symbol: 'BTC-USD',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    last: Schema.optionalKey(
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
                            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
                        }),
                        price: Schema.Number.annotate({
                          description:
                            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
                        }),
                        size: Schema.Number.annotate({
                          description: 'The size of a trade (also known as volume).',
                        }),
                        timestamp: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The Unix millisecond timestamp.',
                        }),
                      }).annotate({
                        description:
                          'Contains the requested trade data for the specified cryptocurrency pair.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                    symbol: Schema.String.annotate({
                      description: 'The symbol pair that was evaluated from the request.',
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'conditions,exchange,price,size,timestamp\n1,4,16835.42,0.006909,1605560885027\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'The last tick for this currency pair.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Last Trade for a Crypto Pair',
      tags: ['crypto:last:trade'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last_quote/currencies/:from/:to',
    describeRoute({
      description: 'Get the last quote tick for a forex currency pair.',
      operationId: 'LastQuoteCurrencies',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                last: { ask: 0.73124, bid: 0.73122, exchange: 48, timestamp: 1605557756000 },
                request_id: 'a73a29dbcab4613eeaf48583d3baacf0',
                status: 'success',
                symbol: 'AUD/USD',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    last: Schema.optionalKey(
                      Schema.Struct({
                        ask: Schema.Number.annotate({ description: 'The ask price.' }),
                        bid: Schema.Number.annotate({ description: 'The bid price.' }),
                        exchange: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                        }),
                        timestamp: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The Unix millisecond timestamp.',
                        }),
                      }).annotate({
                        description:
                          'Contains the requested quote data for the specified forex currency pair.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                    symbol: Schema.String.annotate({
                      description: 'The symbol pair that was evaluated from the request.',
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example: 'ask,bid,exchange,timestamp\n0.73124,0.73122,48,1605557756000\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'The last quote tick for this currency pair.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Last Quote for a Currency Pair',
      tags: ['fx:last:quote'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/marketstatus/now',
    describeRoute({
      description: 'Get the current trading status of the exchanges and overall financial markets.',
      operationId: 'GetMarketStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                afterHours: true,
                currencies: { crypto: 'open', fx: 'open' },
                earlyHours: false,
                exchanges: { nasdaq: 'extended-hours', nyse: 'extended-hours', otc: 'closed' },
                market: 'extended-hours',
                serverTime: '2020-11-10T17:37:37-05:00',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    afterHours: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether or not the market is in post-market hours.',
                      }),
                    ),
                    currencies: Schema.optionalKey(
                      Schema.Struct({
                        crypto: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The status of the crypto market.',
                          }),
                        ),
                        fx: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The status of the forex market.',
                          }),
                        ),
                      }).annotate({
                        description: 'Contains the status of various currency markets.',
                      }),
                    ),
                    earlyHours: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether or not the market is in pre-market hours.',
                      }),
                    ),
                    exchanges: Schema.optionalKey(
                      Schema.Struct({
                        nasdaq: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The status of the Nasdaq market.',
                          }),
                        ),
                        nyse: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The status of the NYSE market.' }),
                        ),
                        otc: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The status of the OTC market.' }),
                        ),
                      }).annotate({
                        description:
                          'Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).',
                      }),
                    ),
                    indicesGroups: Schema.optionalKey(
                      Schema.Struct({
                        cccy: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
                          }),
                        ),
                        cgi: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The status of Cboe Global Indices ("CGI") trading hours.',
                          }),
                        ),
                        dow_jones: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The status of Dow Jones indices trading hours',
                          }),
                        ),
                        ftse_russell: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
                          }),
                        ),
                        msci: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
                          }),
                        ),
                        mstar: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The status of Morningstar ("MSTAR") indices trading hours.',
                          }),
                        ),
                        mstarc: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The status of Morningstar Customer ("MSTARC") indices trading hours.',
                          }),
                        ),
                        nasdaq: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
                          }),
                        ),
                        s_and_p: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The status of Standard & Poor\'s ("S&P") indices trading hours.',
                          }),
                        ),
                        societe_generale: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The status of Societe Generale indices trading hours.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Contains the status of various index groups (e.g., MSCI, FTSE Russell).',
                      }),
                    ),
                    market: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The status of the market as a whole.',
                      }),
                    ),
                    overnight: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
                      }),
                    ),
                    serverTime: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The current time of the server, returned as a date-time in RFC3339 format.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Market Status',
      tags: ['reference:stocks:market'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/marketstatus/upcoming',
    describeRoute({
      description: 'Get upcoming market holidays and their open/close times.',
      operationId: 'GetMarketHolidays',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { date: '2020-11-26', exchange: 'NYSE', name: 'Thanksgiving', status: 'closed' },
                { date: '2020-11-26', exchange: 'NASDAQ', name: 'Thanksgiving', status: 'closed' },
                { date: '2020-11-26', exchange: 'OTC', name: 'Thanksgiving', status: 'closed' },
                {
                  close: '2020-11-27T18:00:00.000Z',
                  date: '2020-11-27',
                  exchange: 'NASDAQ',
                  name: 'Thanksgiving',
                  open: '2020-11-27T14:30:00.000Z',
                  status: 'early-close',
                },
                {
                  close: '2020-11-27T18:00:00.000Z',
                  date: '2020-11-27',
                  exchange: 'NYSE',
                  name: 'Thanksgiving',
                  open: '2020-11-27T14:30:00.000Z',
                  status: 'early-close',
                },
              ],
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      close: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The market close time on the holiday (if it's not closed).",
                        }),
                      ),
                      date: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The date of the holiday.' }),
                      ),
                      exchange: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Which market the record is for.' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The name of the holiday.' }),
                      ),
                      open: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The market open time on the holiday (if it's not closed).",
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The status of the market on the holiday.',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Market Holidays',
      tags: ['reference:stocks:market'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/crypto/:from/:to/:date',
    describeRoute({
      description: 'Get the open, close prices of a cryptocurrency symbol on a certain day.\n',
      operationId: 'GetCryptoOpenClose',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                close: 11050.64,
                closingTrades: [
                  { c: [2], i: '973323250', p: 11050.64, s: 0.006128, t: 1602287999795, x: 4 },
                  { c: [1], i: '105717893', p: 11049.4, s: 0.014, t: 1602287999659, x: 17 },
                ],
                day: '2020-10-09T00:00:00.000Z',
                isUTC: true,
                open: 10932.44,
                openTrades: [
                  { c: [2], i: '511235746', p: 10932.44, s: 0.002, t: 1602201600056, x: 1 },
                  { c: [2], i: '511235751', p: 10923.76, s: 0.02, t: 1602201600141, x: 4 },
                ],
                symbol: 'BTC-USD',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    close: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    closingTrades: Schema.Array(
                      Schema.Struct({
                        c: Schema.Array(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The condition code.',
                          }),
                        ).annotate({
                          description:
                            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                        }),
                        i: Schema.String.annotate({
                          description:
                            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                        }),
                        p: Schema.Number.annotate({
                          description:
                            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                        }),
                        s: Schema.Number.annotate({
                          description: 'The size of a trade (also known as volume).\n',
                        }),
                        t: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The Unix millisecond timestamp for the start of the aggregate window.',
                        }),
                        x: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                        }),
                      }),
                    ).annotate({
                      description: 'An array of results containing the requested data.',
                    }),
                    day: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({ description: 'The date requested.' }),
                    isUTC: Schema.Boolean.annotate({
                      description: 'Whether or not the timestamps are in UTC timezone.',
                    }),
                    open: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    openTrades: Schema.Array(
                      Schema.Struct({
                        c: Schema.Array(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The condition code.',
                          }),
                        ).annotate({
                          description:
                            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                        }),
                        i: Schema.String.annotate({
                          description:
                            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                        }),
                        p: Schema.Number.annotate({
                          description:
                            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                        }),
                        s: Schema.Number.annotate({
                          description: 'The size of a trade (also known as volume).\n',
                        }),
                        t: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The Unix millisecond timestamp for the start of the aggregate window.',
                        }),
                        x: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                        }),
                      }),
                    ).annotate({
                      description: 'An array of results containing the requested data.',
                    }),
                    symbol: Schema.String.annotate({
                      description: 'The symbol pair that was evaluated from the request.',
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'isUTC,day,open,close,openTrades,closingTrades\ntrue,2020-10-09,10932.44,11050.64,"[{\\"s\\":0.002,\\"p\\":10932.44,\\"x\\":1,\\"t\\":1602201600056,\\"c\\":[2],\\"i\\":\\"511235746\\"},{\\"s\\":0.02,\\"p\\":10923.76,\\"x\\":4,\\"t\\":1602201600141,\\"c\\":[2],\\"i\\":\\"511235751\\"}]","[{\\"s\\":0.006128,\\"p\\":11050.64,\\"x\\":4,\\"t\\":1602287999795,\\"c\\":[2],\\"i\\":\\"973323250\\"},{\\"s\\":0.014,\\"p\\":11049.4,\\"x\\":17,\\"t\\":1602287999659,\\"c\\":[1],\\"i\\":\\"105717893\\"}]"\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'The open/close of this symbol.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Daily Open/Close',
      tags: ['crypto:open-close'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adjusted: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:indicesTicker/:date',
    describeRoute({
      description:
        'Get the open, close and afterhours values of a index symbol on a certain date.\n',
      operationId: 'GetIndicesOpenClose',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                afterHours: 11830.43006295237,
                close: 11830.28178808306,
                from: '2023-03-10T00:00:00.000Z',
                high: 12069.62262033557,
                low: 11789.85923449393,
                open: 12001.69552583921,
                preMarket: 12001.69552583921,
                status: 'OK',
                symbol: 'I:NDX',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    afterHours: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The close value of the ticker symbol in after hours trading.',
                      }),
                    ),
                    close: Schema.Number.annotate({
                      description: 'The close value for the symbol in the given time period.',
                    }),
                    from: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({ description: 'The requested date.' }),
                    high: Schema.Number.annotate({
                      description: 'The highest value for the symbol in the given time period.',
                    }),
                    low: Schema.Number.annotate({
                      description: 'The lowest value for the symbol in the given time period.',
                    }),
                    open: Schema.Number.annotate({
                      description: 'The open value for the symbol in the given time period.',
                    }),
                    preMarket: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The open value of the ticker symbol in pre-market trading.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                    symbol: Schema.String.annotate({
                      description: 'The exchange symbol that this item is traded under.',
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'from,open,high,low,close,afterHours,preMarket\n2023-01-10,12001.69552583921,12069.62262033557,11789.85923449393,11830.28178808306,26122646,11830.43006295237,12001.69552583921\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'The open/close of this stock symbol.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Daily Open/Close',
      tags: ['stocks:open-close'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ indicesTicker: Schema.String, date: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:optionsTicker/:date',
    describeRoute({
      description:
        'Get the open, close and afterhours prices of an options contract on a certain date.\n',
      operationId: 'GetOptionsOpenClose',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                afterHours: 26.35,
                close: 26.35,
                from: '2023-01-09',
                high: 26.35,
                low: 25,
                open: 25,
                preMarket: 25,
                status: 'OK',
                symbol: 'O:TSLA210903C00700000',
                volume: 2,
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    afterHours: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The close price of the ticker symbol in after hours trading.',
                      }),
                    ),
                    close: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    from: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({ description: 'The requested date.' }),
                    high: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    low: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    open: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    preMarket: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The open price of the ticker symbol in pre-market trading.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                    symbol: Schema.String.annotate({
                      description: 'The exchange symbol that this item is traded under.',
                    }),
                    volume: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'from,open,high,low,close,volume,afterHours,preMarket\n2023-01-09,25,26.35,25,26.35,2,26.35,25\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'The open/close of this stock symbol.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Daily Open/Close',
      tags: ['options:open-close'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adjusted: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:stocksTicker/:date',
    describeRoute({
      description:
        'Get the open, close and afterhours prices of a stock symbol on a certain date.\n',
      operationId: 'GetStocksOpenClose',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                afterHours: 322.1,
                close: 325.12,
                from: '2023-01-09',
                high: 326.2,
                low: 322.3,
                open: 324.66,
                preMarket: 324.5,
                status: 'OK',
                symbol: 'AAPL',
                volume: 26122646,
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    afterHours: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The close price of the ticker symbol in after hours trading.',
                      }),
                    ),
                    close: Schema.Number.annotate({
                      description: 'The close price for the symbol in the given time period.',
                    }),
                    from: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({ description: 'The requested date.' }),
                    high: Schema.Number.annotate({
                      description: 'The highest price for the symbol in the given time period.',
                    }),
                    low: Schema.Number.annotate({
                      description: 'The lowest price for the symbol in the given time period.',
                    }),
                    open: Schema.Number.annotate({
                      description: 'The open price for the symbol in the given time period.',
                    }),
                    otc: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                      }),
                    ),
                    preMarket: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The open price of the ticker symbol in pre-market trading.',
                      }),
                    ),
                    status: Schema.String.annotate({
                      description: "The status of this request's response.",
                    }),
                    symbol: Schema.String.annotate({
                      description: 'The exchange symbol that this item is traded under.',
                    }),
                    volume: Schema.Number.annotate({
                      description: 'The trading volume of the symbol in the given time period.',
                    }),
                  }),
                ),
              ),
            },
            'text/csv': {
              example:
                'from,open,high,low,close,volume,afterHours,preMarket\n2023-01-09,324.66,326.2,322.3,325.12,26122646,322.1,324.5\n',
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'The open/close of this stock symbol.',
        },
        default: { description: 'Unexpected error' },
      },
      summary: 'Daily Open/Close',
      tags: ['stocks:open-close'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stocksTicker: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adjusted: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/ipos',
    describeRoute({
      description:
        'Contains comprehensive data about Initial Public Offerings (IPOs) and direct listings for US stocks, tracking both historical and pending offerings with detailed pricing, share, and timing information.',
      operationId: 'get_v1_reference_ipos',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '6a7e466379af0a71039d60cc78e72282',
                results: [
                  {
                    announced_date: '2024-06-01',
                    currency_code: 'USD',
                    final_issue_price: 17,
                    highest_offer_price: 17,
                    ipo_status: 'history',
                    isin: 'US75383L1026',
                    issuer_name: 'Rapport Therapeutics Inc.',
                    last_updated: '2024-06-27',
                    listing_date: '2024-06-07',
                    lot_size: 100,
                    lowest_offer_price: 17,
                    max_shares_offered: 8000000,
                    min_shares_offered: 1000000,
                    primary_exchange: 'XNAS',
                    security_description: 'Ordinary Shares',
                    security_type: 'CS',
                    shares_outstanding: 35376457,
                    ticker: 'RAPP',
                    total_offer_size: 136000000,
                    us_code: '75383L102',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Schema.Array(
                      Schema.Struct({
                        announced_date: Schema.optionalKey(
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
                              description: 'The date when the IPO event was announced.',
                            }),
                        ),
                        currency_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Underlying currency of the security.',
                          }),
                        ),
                        final_issue_price: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The price set by the company and its underwriters before the IPO goes live.',
                          }),
                        ),
                        highest_offer_price: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The highest price within the IPO price range that the company might use to price the shares.',
                          }),
                        ),
                        ipo_status: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The status of the IPO.' }),
                        ),
                        isin: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                          }),
                        ),
                        issuer_name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of issuer.' }),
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
                              description: 'The date when the IPO event was last modified.',
                            }),
                        ),
                        listing_date: Schema.optionalKey(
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
                              description: 'First trading date for the newly listed entity.',
                            }),
                        ),
                        lot_size: Schema.optionalKey(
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
                                'The minimum number of shares that an investor may apply for during an IPO.',
                            }),
                        ),
                        lowest_offer_price: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                          }),
                        ),
                        max_shares_offered: Schema.optionalKey(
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
                                'The upper limit of the shares that the company is offering to investors.',
                            }),
                        ),
                        min_shares_offered: Schema.optionalKey(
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
                                'The lower limit of shares that the company is willing to sell in the IPO.',
                            }),
                        ),
                        primary_exchange: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                          }),
                        ),
                        security_description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A brief description of the security. e.g. Class A Shares',
                          }),
                        ),
                        security_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The classification of the stock. For example, CS stands for Common Stock.',
                          }),
                        ),
                        shares_outstanding: Schema.optionalKey(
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
                                'The total number of shares that the company has issued and are held by investors.',
                            }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The ticker symbol of the IPO event.',
                          }),
                        ),
                        total_offer_size: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The total amount raised by the company for IPO.',
                          }),
                        ),
                        us_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'The results for this request.' }),
                    status: Schema.Literal('OK').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
            'application/vnd.apache.arrow.file': {
              schema: {
                description:
                  "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
              },
            },
          },
          description: 'A list of results.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'A message describing the source of the error.',
                    }),
                    request_id: Schema.String.annotate({
                      description: 'A request id assigned by the server.',
                    }),
                    status: Schema.Literal('ERROR').annotate({
                      description: "The status of this request's response.",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'An error message.',
        },
      },
      tags: ['us_stocks_reference'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          us_code: Schema.optionalKey(Schema.String),
          'us_code.any_of': Schema.optionalKey(Schema.String),
          'us_code.gt': Schema.optionalKey(Schema.String),
          'us_code.gte': Schema.optionalKey(Schema.String),
          'us_code.lt': Schema.optionalKey(Schema.String),
          'us_code.lte': Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          'isin.any_of': Schema.optionalKey(Schema.String),
          'isin.gt': Schema.optionalKey(Schema.String),
          'isin.gte': Schema.optionalKey(Schema.String),
          'isin.lt': Schema.optionalKey(Schema.String),
          'isin.lte': Schema.optionalKey(Schema.String),
          listing_date: Schema.optionalKey(Schema.String),
          'listing_date.gt': Schema.optionalKey(Schema.String),
          'listing_date.gte': Schema.optionalKey(Schema.String),
          'listing_date.lt': Schema.optionalKey(Schema.String),
          'listing_date.lte': Schema.optionalKey(Schema.String),
          ipo_status: Schema.optionalKey(
            Schema.Literals([
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ]),
          ),
          'ipo_status.any_of': Schema.optionalKey(
            Schema.Literals([
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ]),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('listing_date.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings',
    describeRoute({
      description: 'List filings',
      operationId: 'ListFilings',
      responses: {
        '200': {
          content: {
            'application/json': {
              description: 'FIXME',
              example: {},
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next_url: Schema.optionalKey(Schema.String),
                    request_id: Schema.String,
                    results: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          acceptance_datetime: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
                            }),
                          ),
                          accession_number: Schema.String.annotate({
                            description: 'Filing Accession Number',
                          }),
                          entities: Schema.Array(
                            Schema.Struct({
                              company_data: Schema.optionalKey(
                                Schema.Struct({
                                  cik: Schema.String.annotate({
                                    description: 'Central Index Key (CIK) Number',
                                  }),
                                  name: Schema.String.annotate({
                                    jsonSchemaExamples: ['Facebook Inc'],
                                  }),
                                  sic: Schema.String.annotate({
                                    description: 'Standard Industrial Classification (SIC)',
                                  }),
                                  ticker: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Ticker' }),
                                  ),
                                }),
                              ),
                              relation: Schema.Literal('filer').annotate({
                                description: 'Relationship of this entity to the filing.',
                              }),
                            }).annotate({
                              description: 'A filing entity (e.g. the document filer).',
                            }),
                          ).annotate({
                            description:
                              'Entities related to the filing (e.g. the document filers).',
                          }),
                          files_count: Schema.Union([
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
                              description: 'The number of files associated with the filing.',
                            }),
                          filing_date: Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate(
                            {
                              description: 'The date when the filing was filed in YYYYMMDD format.',
                              jsonSchemaExamples: ['20210101'],
                            },
                          ),
                          id: Schema.String.annotate({
                            description: 'Unique identifier for the filing.',
                          }),
                          period_of_report_date: Schema.String.check(
                            Schema.isPattern(/^[0-9]{8}$/),
                          ).annotate({
                            description: 'The period of report for the filing in YYYYMMDD format.',
                            jsonSchemaExamples: ['20210101'],
                          }),
                          source_url: Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'The source URL is a link back to the upstream source for this filing\ndocument.',
                            jsonSchemaExamples: [
                              'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
                            ],
                          }),
                          type: Schema.Literals(['10-K', '10-Q']).annotate({
                            description: 'Filing Type',
                          }),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) => ['download_url'].every((key) => key in input)),
                      ),
                    ),
                    status: Schema.String,
                  }),
                ),
              ),
            },
          },
          description: 'FIXME',
        },
      },
      summary: 'SEC Filings',
      tags: ['reference:sec:filings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['10-K', '10-Q']).annotate({ description: 'Filing Type' }),
          ),
          filing_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          period_of_report_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          has_xbrl: Schema.optionalKey(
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
          'entities.company_data.name': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facebook Inc'] }),
          ),
          'entities.company_data.cik': Schema.optionalKey(
            Schema.String.annotate({ description: 'Central Index Key (CIK) Number' }),
          ),
          'entities.company_data.ticker': Schema.optionalKey(
            Schema.String.annotate({ description: 'Ticker' }),
          ),
          'entities.company_data.sic': Schema.optionalKey(
            Schema.String.annotate({ description: 'Standard Industrial Classification (SIC)' }),
          ),
          'filing_date.gte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.gt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.lte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.lt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.gte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.gt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.lte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.lt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'entities.company_data.name.search': Schema.optionalKey(Schema.String),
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
          sort: Schema.Literals(['filing_date', 'period_of_report_date'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('filing_date')))
            .annotate({ jsonSchemaExamples: ['filing_date'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id',
    describeRoute({
      description: 'Get filing',
      operationId: 'GetFiling',
      responses: {
        '200': {
          content: {
            'application/json': {
              description: 'FIXME',
              example: {},
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          acceptance_datetime: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
                            }),
                          ),
                          accession_number: Schema.String.annotate({
                            description: 'Filing Accession Number',
                          }),
                          entities: Schema.Array(
                            Schema.Struct({
                              company_data: Schema.optionalKey(
                                Schema.Struct({
                                  cik: Schema.String.annotate({
                                    description: 'Central Index Key (CIK) Number',
                                  }),
                                  name: Schema.String.annotate({
                                    jsonSchemaExamples: ['Facebook Inc'],
                                  }),
                                  sic: Schema.String.annotate({
                                    description: 'Standard Industrial Classification (SIC)',
                                  }),
                                  ticker: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Ticker' }),
                                  ),
                                }),
                              ),
                              relation: Schema.Literal('filer').annotate({
                                description: 'Relationship of this entity to the filing.',
                              }),
                            }).annotate({
                              description: 'A filing entity (e.g. the document filer).',
                            }),
                          ).annotate({
                            description:
                              'Entities related to the filing (e.g. the document filers).',
                          }),
                          files_count: Schema.Union([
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
                              description: 'The number of files associated with the filing.',
                            }),
                          filing_date: Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate(
                            {
                              description: 'The date when the filing was filed in YYYYMMDD format.',
                              jsonSchemaExamples: ['20210101'],
                            },
                          ),
                          id: Schema.String.annotate({
                            description: 'Unique identifier for the filing.',
                          }),
                          period_of_report_date: Schema.String.check(
                            Schema.isPattern(/^[0-9]{8}$/),
                          ).annotate({
                            description: 'The period of report for the filing in YYYYMMDD format.',
                            jsonSchemaExamples: ['20210101'],
                          }),
                          source_url: Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'The source URL is a link back to the upstream source for this filing\ndocument.',
                            jsonSchemaExamples: [
                              'https://www.sec.gov/Archives/edgar/data/0001326801/000132680119000037/0001326801-19-000037-index.html',
                            ],
                          }),
                          type: Schema.Literals(['10-K', '10-Q']).annotate({
                            description: 'Filing Type',
                          }),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) => ['download_url'].every((key) => key in input)),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'FIXME',
        },
      },
      summary: 'SEC Filing',
      tags: ['reference:sec:filing'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files',
    describeRoute({
      description: 'List filing files',
      operationId: 'ListFilingFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              description: 'FIXME',
              example: {},
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()),
                    next_url: Schema.optionalKey(Schema.String),
                    request_id: Schema.String,
                    results: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          description: Schema.String.annotate({
                            description: 'A description for the contents of the file.',
                          }),
                          filename: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The name for the file.' }),
                          ),
                          id: Schema.String.annotate({
                            description: 'An identifier unique to the filing for this data entry.',
                            jsonSchemaExamples: ['1'],
                          }),
                          sequence: Schema.Union([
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
                            .annotate({ description: 'File Sequence Number' }),
                          size_bytes: Schema.Union([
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
                            .annotate({ description: 'The size of the file in bytes.' }),
                          source_url: Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'The source URL is a link back to the upstream source for this file.',
                          }),
                          type: Schema.String.annotate({
                            description: 'The type of document contained in the file.',
                          }),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(Schema.makeFilter((input) => ['file'].every((key) => key in input)))
                        .annotate({
                          description:
                            'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
                        }),
                    ),
                    status: Schema.String,
                  }),
                ),
              ),
            },
          },
          description: 'FIXME',
        },
      },
      summary: 'SEC Filing Files',
      tags: ['reference:sec:filing:files'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sequence: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'sequence.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          'filename.gte': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.gt': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.lte': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.lt': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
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
          sort: Schema.Literals(['sequence', 'filename'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('sequence')))
            .annotate({ jsonSchemaExamples: ['sequence'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files/:file_id',
    describeRoute({
      description: 'Get filing file',
      operationId: 'GetFilingFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.String.annotate({
                        description: 'A description for the contents of the file.',
                      }),
                      filename: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The name for the file.' }),
                      ),
                      id: Schema.String.annotate({
                        description: 'An identifier unique to the filing for this data entry.',
                        jsonSchemaExamples: ['1'],
                      }),
                      sequence: Schema.Union([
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
                        .annotate({ description: 'File Sequence Number' }),
                      size_bytes: Schema.Union([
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
                        .annotate({ description: 'The size of the file in bytes.' }),
                      source_url: Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ).annotate({
                        description:
                          'The source URL is a link back to the upstream source for this file.',
                      }),
                      type: Schema.String.annotate({
                        description: 'The type of document contained in the file.',
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(Schema.makeFilter((input) => ['file'].every((key) => key in input)))
                    .annotate({
                      description:
                        'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
                    }),
                ),
              ),
            },
          },
          description: 'The file data.',
        },
      },
      summary: 'SEC Filing File',
      tags: ['reference:sec:filing:file'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
          file_id: Schema.String.annotate({
            description: 'An identifier unique to the filing for this data entry.',
            jsonSchemaExamples: ['1'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/related-companies/:ticker',
    describeRoute({
      description:
        'Get a list of tickers related to the queried ticker based on News and Returns data.',
      operationId: 'GetRelatedCompanies',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '31d59dda-80e5-4721-8496-d0d32a654afe',
                results: [
                  { ticker: 'MSFT' },
                  { ticker: 'GOOGL' },
                  { ticker: 'AMZN' },
                  { ticker: 'FB' },
                  { ticker: 'TSLA' },
                  { ticker: 'NVDA' },
                  { ticker: 'INTC' },
                  { ticker: 'ADBE' },
                  { ticker: 'NFLX' },
                  { ticker: 'PYPL' },
                ],
                status: 'OK',
                stock_symbol: 'AAPL',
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
                      Schema.Array(
                        Schema.Struct({
                          ticker: Schema.String.annotate({
                            description: 'A ticker related to the requested ticker.',
                          }),
                        }).annotate({
                          description: 'The tickers related to the requested ticker.',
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
                    ticker: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The ticker being queried.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Related Companies.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
      },
      summary: 'Related Companies',
      tags: ['reference:related:companies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
