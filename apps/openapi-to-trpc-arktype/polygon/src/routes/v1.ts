import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ConversionFromTo: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        'amount?': 'number',
        'precision?': '0 | 1 | 2 | 3 | 4',
      }),
    )
    .output(
      type({
        converted: type('number').describe('The result of the conversion.'),
        from: type('string').describe('The "from" currency symbol.'),
        initialAmount: type('number').describe('The amount to convert.'),
        'last?': type({
          ask: type('number').describe('The ask price.'),
          bid: type('number').describe('The bid price.'),
          exchange: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
        }).describe('Contains the requested quote data for the specified forex currency pair.'),
        request_id: type('string').describe('A request id assigned by the server.'),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
        to: type('string').describe('The "to" currency symbol.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoricCryptoFromToDate: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(type('string').describe("The status of this request's response.")).and(
        type({
          day: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date that was evaluated from the request.'),
          map: type({}).describe('A map for shortened result keys.'),
          msLatency: type('number.integer').describe(
            'The milliseconds of latency for the query results.',
          ),
          symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
          ticks: type(
            type({
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
                ),
              i: type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
              p: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
              s: type('number').describe('The size of a trade (also known as volume).\n'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              x: type('number.integer').describe(
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              ),
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoricForexFromToDate: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          day: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The date that was evaluated from the request.'),
          map: type({}).describe('A map for shortened result keys.'),
          msLatency: type('number.integer').describe(
            'The milliseconds of latency for the query results.',
          ),
          pair: type('string').describe('The currency pair that was evaluated from the request.'),
          ticks: type(
            type({
              a: type('number').describe('The ask price.'),
              b: type('number').describe('The bid price.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              x: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaCryptoTicker: t.procedure
    .input(
      type({
        cryptoTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaFxTicker: t.procedure
    .input(
      type({
        fxTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaIndicesTicker: t.procedure
    .input(
      type({
        indicesTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaOptionsTicker: t.procedure
    .input(
      type({
        optionsTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsEmaStockTicker: t.procedure
    .input(
      type({
        stockTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the EMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdCryptoTicker: t.procedure
    .input(
      type({
        cryptoTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'short_window?': 'number.integer',
        'long_window?': 'number.integer',
        'signal_window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdFxTicker: t.procedure
    .input(
      type({
        fxTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'short_window?': 'number.integer',
        'long_window?': 'number.integer',
        'signal_window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdIndicesTicker: t.procedure
    .input(
      type({
        indicesTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'short_window?': 'number.integer',
        'long_window?': 'number.integer',
        'signal_window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdOptionsTicker: t.procedure
    .input(
      type({
        optionsTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'short_window?': 'number.integer',
        'long_window?': 'number.integer',
        'signal_window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsMacdStockTicker: t.procedure
    .input(
      type({
        stockTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'short_window?': 'number.integer',
        'long_window?': 'number.integer',
        'signal_window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'histogram?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The difference between the MACD line (value) and the signal line (signal). Positive histogram values indicate upward (bullish) momentum, while negative histogram values indicate downward (bearish) momentum.',
                ),
              'signal?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The signal line value, calculated as the exponential moving average (EMA) of the MACD line (value) over the signal period defined in the request parameters. Traders typically use crossovers between the MACD and signal lines as trading signals.',
                ),
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe(
              'Each entry in the values array represents MACD indicator data for a specific timestamp and includes:',
            ),
        }).describe('The results of the MACD indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiCryptoTicker: t.procedure
    .input(
      type({
        cryptoTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiFxTicker: t.procedure
    .input(
      type({
        fxTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiIndicesTicker: t.procedure
    .input(
      type({
        indicesTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiOptionsTicker: t.procedure
    .input(
      type({
        optionsTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsRsiStockTicker: t.procedure
    .input(
      type({
        stockTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the RSI indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaCryptoTicker: t.procedure
    .input(
      type({
        cryptoTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaFxTicker: t.procedure
    .input(
      type({
        fxTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaIndicesTicker: t.procedure
    .input(
      type({
        indicesTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaOptionsTicker: t.procedure
    .input(
      type({
        optionsTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndicatorsSmaStockTicker: t.procedure
    .input(
      type({
        stockTicker: 'string',
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': 'boolean',
        'window?': 'number.integer',
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': 'boolean',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer <= 5000',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type({
          'underlying?': type({
            'aggregates?': type(
              type({
                c: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The close price for the symbol in the given time period.'),
                h: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The highest price for the symbol in the given time period.'),
                l: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The lowest price for the symbol in the given time period.'),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The open price for the symbol in the given time period.'),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The Unix Msec timestamp for the start of the aggregate window.'),
                v: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The trading volume of the symbol in the given time period.'),
                vw: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('The array of aggregates used in the calculation of this indicator.'),
            'url?': type('string').describe(
              'The URL which can be used to request the underlying aggregates used in this request.',
            ),
          }).describe('The underlying aggregates used.'),
          'values?': type(
            type({
              'timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The Unix Msec timestamp from the last aggregate used in this calculation.',
                ),
              'value?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'The MACD line value, calculated as the difference between the short-term and long-term exponential moving averages (EMAs) based on the periods specified in the request parameters.',
                ),
            }),
          )
            .array()
            .describe('Timestamp or indicator value.'),
        }).describe('The results of the SMA indicator calculation.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LastCryptoFromTo: t.procedure
    .input(type({ from: 'string', to: 'string' }))
    .output(
      type({
        'last?': type({
          'conditions?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
            ),
          exchange: type('number.integer').describe(
            'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.',
          ),
          price: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          size: type('number').describe('The size of a trade (also known as volume).'),
          timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
        }).describe('Contains the requested trade data for the specified cryptocurrency pair.'),
        request_id: type('string').describe('A request id assigned by the server.'),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LastQuoteCurrenciesFromTo: t.procedure
    .input(type({ from: 'string', to: 'string' }))
    .output(
      type({
        'last?': type({
          ask: type('number').describe('The ask price.'),
          bid: type('number').describe('The bid price.'),
          exchange: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          timestamp: type('number.integer').describe('The Unix millisecond timestamp.'),
        }).describe('Contains the requested quote data for the specified forex currency pair.'),
        request_id: type('string').describe('A request id assigned by the server.'),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketstatusNow: t.procedure
    .output(
      type({
        'afterHours?': type('boolean').describe(
          'Whether or not the market is in post-market hours.',
        ),
        'currencies?': type({
          'crypto?': type('string').describe('The status of the crypto market.'),
          'fx?': type('string').describe('The status of the forex market.'),
        }).describe('Contains the status of various currency markets.'),
        'earlyHours?': type('boolean').describe(
          'Whether or not the market is in pre-market hours.',
        ),
        'exchanges?': type({
          'nasdaq?': type('string').describe('The status of the Nasdaq market.'),
          'nyse?': type('string').describe('The status of the NYSE market.'),
          'otc?': type('string').describe('The status of the OTC market.'),
        }).describe('Contains the status of different US stock exchanges (e.g., Nasdaq, NYSE).'),
        'indicesGroups?': type({
          'cccy?': type('string').describe(
            'The status of Cboe Streaming Market Indices Cryptocurrency ("CCCY") indices trading hours.',
          ),
          'cgi?': type('string').describe(
            'The status of Cboe Global Indices ("CGI") trading hours.',
          ),
          'dow_jones?': type('string').describe('The status of Dow Jones indices trading hours'),
          'ftse_russell?': type('string').describe(
            'The status of Financial Times Stock Exchange Group ("FTSE") Russell indices trading hours.',
          ),
          'msci?': type('string').describe(
            'The status of Morgan Stanley Capital International ("MSCI") indices trading hours.',
          ),
          'mstar?': type('string').describe(
            'The status of Morningstar ("MSTAR") indices trading hours.',
          ),
          'mstarc?': type('string').describe(
            'The status of Morningstar Customer ("MSTARC") indices trading hours.',
          ),
          'nasdaq?': type('string').describe(
            'The status of National Association of Securities Dealers Automated Quotations ("Nasdaq") indices trading hours.',
          ),
          's_and_p?': type('string').describe(
            'The status of Standard & Poor\'s ("S&P") indices trading hours.',
          ),
          'societe_generale?': type('string').describe(
            'The status of Societe Generale indices trading hours.',
          ),
        }).describe('Contains the status of various index groups (e.g., MSCI, FTSE Russell).'),
        'market?': type('string').describe('The status of the market as a whole.'),
        'overnight?': type('boolean').describe(
          'Whether or not the market is in overnight hours (9:00 PM to 4:00 AM ET).',
        ),
        'serverTime?': type('string').describe(
          'The current time of the server, returned as a date-time in RFC3339 format.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketstatusUpcoming: t.procedure
    .output(
      type(
        type({
          'close?': type('string').describe(
            "The market close time on the holiday (if it's not closed).",
          ),
          'date?': type('string').describe('The date of the holiday.'),
          'exchange?': type('string').describe('Which market the record is for.'),
          'name?': type('string').describe('The name of the holiday.'),
          'open?': type('string').describe(
            "The market open time on the holiday (if it's not closed).",
          ),
          'status?': type('string').describe('The status of the market on the holiday.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseCryptoFromToDate: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'adjusted?': 'boolean',
      }),
    )
    .output(
      type({
        close: type('number').describe('The close price for the symbol in the given time period.'),
        closingTrades: type(
          type({
            c: type(type('number.integer').describe('The condition code.'))
              .array()
              .describe(
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              ),
            i: type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            ),
            p: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            ),
            s: type('number').describe('The size of a trade (also known as volume).\n'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            x: type('number.integer').describe(
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        day: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The date requested.'),
        isUTC: type('boolean').describe('Whether or not the timestamps are in UTC timezone.'),
        open: type('number').describe('The open price for the symbol in the given time period.'),
        openTrades: type(
          type({
            c: type(type('number.integer').describe('The condition code.'))
              .array()
              .describe(
                'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
              ),
            i: type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
            ),
            p: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
            ),
            s: type('number').describe('The size of a trade (also known as volume).\n'),
            t: type('number.integer').describe(
              'The Unix millisecond timestamp for the start of the aggregate window.',
            ),
            x: type('number.integer').describe(
              'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
            ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseIndicesTickerDate: t.procedure
    .input(type({ indicesTicker: 'string', date: 'string' }))
    .output(
      type({
        'afterHours?': type('number').describe(
          'The close value of the ticker symbol in after hours trading.',
        ),
        close: type('number').describe('The close value for the symbol in the given time period.'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The requested date.'),
        high: type('number').describe('The highest value for the symbol in the given time period.'),
        low: type('number').describe('The lowest value for the symbol in the given time period.'),
        open: type('number').describe('The open value for the symbol in the given time period.'),
        'preMarket?': type('number').describe(
          'The open value of the ticker symbol in pre-market trading.',
        ),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The exchange symbol that this item is traded under.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseOptionsTickerDate: t.procedure
    .input(
      type({
        optionsTicker: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'adjusted?': 'boolean',
      }),
    )
    .output(
      type({
        'afterHours?': type('number').describe(
          'The close price of the ticker symbol in after hours trading.',
        ),
        close: type('number').describe('The close price for the symbol in the given time period.'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The requested date.'),
        high: type('number').describe('The highest price for the symbol in the given time period.'),
        low: type('number').describe('The lowest price for the symbol in the given time period.'),
        open: type('number').describe('The open price for the symbol in the given time period.'),
        'otc?': type('boolean').describe(
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
        ),
        'preMarket?': type('number').describe(
          'The open price of the ticker symbol in pre-market trading.',
        ),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The exchange symbol that this item is traded under.'),
        volume: type('number').describe(
          'The trading volume of the symbol in the given time period.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenCloseStocksTickerDate: t.procedure
    .input(
      type({
        stocksTicker: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'adjusted?': 'boolean',
      }),
    )
    .output(
      type({
        'afterHours?': type('number').describe(
          'The close price of the ticker symbol in after hours trading.',
        ),
        close: type('number').describe('The close price for the symbol in the given time period.'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The requested date.'),
        high: type('number').describe('The highest price for the symbol in the given time period.'),
        low: type('number').describe('The lowest price for the symbol in the given time period.'),
        open: type('number').describe('The open price for the symbol in the given time period.'),
        'otc?': type('boolean').describe(
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
        ),
        'preMarket?': type('number').describe(
          'The open price of the ticker symbol in pre-market trading.',
        ),
        status: type('string').describe("The status of this request's response."),
        symbol: type('string').describe('The exchange symbol that this item is traded under.'),
        volume: type('number').describe(
          'The trading volume of the symbol in the given time period.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceIpos: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'us_code?': 'string',
        'us_code.any_of?': 'string',
        'us_code.gt?': 'string',
        'us_code.gte?': 'string',
        'us_code.lt?': 'string',
        'us_code.lte?': 'string',
        'isin?': 'string',
        'isin.any_of?': 'string',
        'isin.gt?': 'string',
        'isin.gte?': 'string',
        'isin.lt?': 'string',
        'isin.lte?': 'string',
        'listing_date?': 'string',
        'listing_date.gt?': 'string',
        'listing_date.gte?': 'string',
        'listing_date.lt?': 'string',
        'listing_date.lte?': 'string',
        'ipo_status?':
          "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
        'ipo_status.any_of?':
          "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type(
          type({
            'announced_date?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The date when the IPO event was announced.'),
            'currency_code?': type('string').describe('Underlying currency of the security.'),
            'final_issue_price?': type('number').describe(
              'The price set by the company and its underwriters before the IPO goes live.',
            ),
            'highest_offer_price?': type('number').describe(
              'The highest price within the IPO price range that the company might use to price the shares.',
            ),
            'ipo_status?': type('string').describe('The status of the IPO.'),
            'isin?': type('string').describe(
              'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
            ),
            'issuer_name?': type('string').describe('Name of issuer.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The date when the IPO event was last modified.'),
            'listing_date?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('First trading date for the newly listed entity.'),
            'lot_size?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The minimum number of shares that an investor may apply for during an IPO.',
              ),
            'lowest_offer_price?': type('number').describe(
              'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
            ),
            'max_shares_offered?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The upper limit of the shares that the company is offering to investors.'),
            'min_shares_offered?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The lower limit of shares that the company is willing to sell in the IPO.',
              ),
            'primary_exchange?': type('string').describe(
              'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
            ),
            'security_description?': type('string').describe(
              'A brief description of the security. e.g. Class A Shares',
            ),
            'security_type?': type('string').describe(
              'The classification of the stock. For example, CS stands for Common Stock.',
            ),
            'shares_outstanding?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total number of shares that the company has issued and are held by investors.',
              ),
            'ticker?': type('string').describe('The ticker symbol of the IPO event.'),
            'total_offer_size?': type('number').describe(
              'The total amount raised by the company for IPO.',
            ),
            'us_code?': type('string').describe(
              'Nine-character alphanumeric code that uniquely identifies a financial security in North America.',
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilings: t.procedure
    .input(
      type({
        'type?': type("'10-K' | '10-Q'").describe('Filing Type'),
        'filing_date?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'period_of_report_date?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'has_xbrl?': 'boolean | null',
        'entities.company_data.name?': 'string',
        'entities.company_data.cik?': type('string').describe('Central Index Key (CIK) Number'),
        'entities.company_data.ticker?': type('string').describe('Ticker'),
        'entities.company_data.sic?': type('string').describe(
          'Standard Industrial Classification (SIC)',
        ),
        'filing_date.gte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.gt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.lte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.lt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'period_of_report_date.gte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.gt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.lte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.lt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'entities.company_data.name.search?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?': "'filing_date' | 'period_of_report_date'",
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next_url?': 'string',
        request_id: 'string',
        results: type(
          type({
            'acceptance_datetime?': type('string').describe(
              'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
            ),
            accession_number: type('string').describe('Filing Accession Number'),
            entities: type(
              type({
                'company_data?': type({
                  cik: type('string').describe('Central Index Key (CIK) Number'),
                  name: 'string',
                  sic: type('string').describe('Standard Industrial Classification (SIC)'),
                  'ticker?': type('string').describe('Ticker'),
                }),
                relation: type("'filer'").describe('Relationship of this entity to the filing.'),
              }).describe('A filing entity (e.g. the document filer).'),
            )
              .array()
              .describe('Entities related to the filing (e.g. the document filers).'),
            files_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of files associated with the filing.'),
            filing_date: type('string')
              .and(/^[0-9]{8}$/)
              .describe('The date when the filing was filed in YYYYMMDD format.'),
            id: type('string').describe('Unique identifier for the filing.'),
            period_of_report_date: type('string')
              .and(/^[0-9]{8}$/)
              .describe('The period of report for the filing in YYYYMMDD format.'),
            source_url: type('string.url').describe(
              'The source URL is a link back to the upstream source for this filing\ndocument.',
            ),
            type: type("'10-K' | '10-Q'").describe('Filing Type'),
            download_url: 'unknown',
          }),
        ).array(),
        status: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingId: t.procedure
    .input(type({ filing_id: type('string').describe('Unique identifier for the filing.') }))
    .output(
      type({
        'results?': type({
          'acceptance_datetime?': type('string').describe(
            'The datetime when the filing was accepted by EDGAR in EST (format: YYYYMMDDHHMMSS)',
          ),
          accession_number: type('string').describe('Filing Accession Number'),
          entities: type(
            type({
              'company_data?': type({
                cik: type('string').describe('Central Index Key (CIK) Number'),
                name: 'string',
                sic: type('string').describe('Standard Industrial Classification (SIC)'),
                'ticker?': type('string').describe('Ticker'),
              }),
              relation: type("'filer'").describe('Relationship of this entity to the filing.'),
            }).describe('A filing entity (e.g. the document filer).'),
          )
            .array()
            .describe('Entities related to the filing (e.g. the document filers).'),
          files_count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of files associated with the filing.'),
          filing_date: type('string')
            .and(/^[0-9]{8}$/)
            .describe('The date when the filing was filed in YYYYMMDD format.'),
          id: type('string').describe('Unique identifier for the filing.'),
          period_of_report_date: type('string')
            .and(/^[0-9]{8}$/)
            .describe('The period of report for the filing in YYYYMMDD format.'),
          source_url: type('string.url').describe(
            'The source URL is a link back to the upstream source for this filing\ndocument.',
          ),
          type: type("'10-K' | '10-Q'").describe('Filing Type'),
          download_url: 'unknown',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingIdFiles: t.procedure
    .input(
      type({
        filing_id: type('string').describe('Unique identifier for the filing.'),
        'sequence?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'filename?': type('string').describe('The name for the file.'),
        'sequence.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'filename.gte?': type('string').describe('The name for the file.'),
        'filename.gt?': type('string').describe('The name for the file.'),
        'filename.lte?': type('string').describe('The name for the file.'),
        'filename.lt?': type('string').describe('The name for the file.'),
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?': "'sequence' | 'filename'",
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next_url?': 'string',
        request_id: 'string',
        results: type(
          type({
            description: type('string').describe('A description for the contents of the file.'),
            'filename?': type('string').describe('The name for the file.'),
            id: type('string').describe('An identifier unique to the filing for this data entry.'),
            sequence: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('File Sequence Number'),
            size_bytes: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The size of the file in bytes.'),
            source_url: type('string.url').describe(
              'The source URL is a link back to the upstream source for this file.',
            ),
            type: type('string').describe('The type of document contained in the file.'),
            file: 'unknown',
          }).describe(
            'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
          ),
        ).array(),
        status: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReferenceSecFilingsFilingIdFilesFileId: t.procedure
    .input(
      type({
        filing_id: type('string').describe('Unique identifier for the filing.'),
        file_id: type('string').describe('An identifier unique to the filing for this data entry.'),
      }),
    )
    .output(
      type({
        description: type('string').describe('A description for the contents of the file.'),
        'filename?': type('string').describe('The name for the file.'),
        id: type('string').describe('An identifier unique to the filing for this data entry.'),
        sequence: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        size_bytes: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The size of the file in bytes.'),
        source_url: type('string.url').describe(
          'The source URL is a link back to the upstream source for this file.',
        ),
        type: type('string').describe('The type of document contained in the file.'),
        file: 'unknown',
      }).describe(
        'File associated with the filing.\n\nThis provides information to uniquly identify the additional data and a URL\nwhere the file may be downloaded.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RelatedCompaniesTicker: t.procedure
    .input(type({ ticker: 'string' }))
    .output(
      type({
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            ticker: type('string').describe('A ticker related to the requested ticker.'),
          }).describe('The tickers related to the requested ticker.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
        'ticker?': type('string').describe('The ticker being queried.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
