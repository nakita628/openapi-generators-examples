import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2AggsGroupedLocaleGlobalMarketCryptoDate: t.procedure
    .input(type({ date: 'string', 'adjusted?': 'boolean' }))
    .output(
      type(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the end of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsGroupedLocaleGlobalMarketFxDate: t.procedure
    .input(type({ date: 'string', 'adjusted?': 'boolean' }))
    .output(
      type(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the end of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsGroupedLocaleUsMarketStocksDate: t.procedure
    .input(type({ date: 'string', 'adjusted?': 'boolean', 'include_otc?': 'boolean' }))
    .output(
      type(
        type({
          adjusted: type('boolean').describe(
            'Whether or not this response was adjusted for splits.',
          ),
          queryCount: type('number.integer').describe(
            'The number of aggregates (minute or day) used to generate the response.',
          ),
          request_id: type('string').describe('A request id assigned by the server.'),
          resultsCount: type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the end of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerCryptoTickerPrev: t.procedure
    .input(type({ cryptoTicker: 'string', 'adjusted?': 'boolean' }))
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the end of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      type({
        cryptoTicker: 'string',
        multiplier: 'number.integer',
        timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        from: 'string',
        to: 'string',
        'adjusted?': 'boolean',
        'sort?': "'asc' | 'desc'",
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerForexTickerPrev: t.procedure
    .input(type({ forexTicker: 'string', 'adjusted?': 'boolean' }))
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerForexTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      type({
        forexTicker: 'string',
        multiplier: 'number.integer',
        timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        from: 'string',
        to: 'string',
        'adjusted?': 'boolean',
        'sort?': "'asc' | 'desc'",
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerIndicesTickerPrev: t.procedure
    .input(type({ indicesTicker: 'string' }))
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close value for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest value for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest value for the symbol in the given time period.',
              ),
              o: type('number').describe('The open value for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      type({
        indicesTicker: 'string',
        multiplier: 'number.integer',
        timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        from: 'string',
        to: 'string',
        'sort?': "'asc' | 'desc'",
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close value for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest value for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest value for the symbol in the given time period.',
              ),
              o: type('number').describe('The open value for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerOptionsTickerPrev: t.procedure
    .input(type({ optionsTicker: 'string', 'adjusted?': 'boolean' }))
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      type({
        optionsTicker: 'string',
        multiplier: 'number.integer',
        timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        from: 'string',
        to: 'string',
        'adjusted?': 'boolean',
        'sort?': "'asc' | 'desc'",
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerStocksTickerPrev: t.procedure
    .input(type({ stocksTicker: 'string', 'adjusted?': 'boolean' }))
    .output(
      type(
        type(
          type({
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          }),
        ).and(
          type({
            adjusted: type('boolean').describe(
              'Whether or not this response was adjusted for splits.',
            ),
            queryCount: type('number.integer').describe(
              'The number of aggregates (minute or day) used to generate the response.',
            ),
            request_id: type('string').describe('A request id assigned by the server.'),
            resultsCount: type('number.integer').describe(
              'The total number of results for this request.',
            ),
            status: type('string').describe("The status of this request's response."),
          }),
        ),
      ).and(
        type({
          'results?': type(
            type({
              T: type('string').describe('The exchange symbol that this item is traded under.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              'vw?': type('number').describe('The volume weighted average price.'),
            }),
          )
            .array()
            .describe('An array of results containing the requested data.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AggsTickerStocksTickerRangeMultiplierTimespanFromTo: t.procedure
    .input(
      type({
        stocksTicker: 'string',
        multiplier: 'number.integer',
        timespan: "'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        from: 'string',
        to: 'string',
        'adjusted?': 'boolean',
        'sort?': "'asc' | 'desc'",
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(
        type(
          type(
            type({
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
            }),
          ).and(
            type({
              adjusted: type('boolean').describe(
                'Whether or not this response was adjusted for splits.',
              ),
              queryCount: type('number.integer').describe(
                'The number of aggregates (minute or day) used to generate the response.',
              ),
              request_id: type('string').describe('A request id assigned by the server.'),
              resultsCount: type('number.integer').describe(
                'The total number of results for this request.',
              ),
              status: type('string').describe("The status of this request's response."),
            }),
          ),
        ).and(
          type({
            'results?': type(
              type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                'n?': type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                'vw?': type('number').describe('The volume weighted average price.'),
              }),
            )
              .array()
              .describe('An array of results containing the requested data.'),
          }),
        ),
      ).and(
        type({
          'next_url?': type('string').describe(
            'If present, this value can be used to fetch the next page of data.',
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastNbboStocksTicker: t.procedure
    .input(type({ stocksTicker: 'string' }))
    .output(
      type({
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type({
          'P?': type('number').describe('The ask price.'),
          'S?': type('number.integer').describe(
            'The ask size. This represents the number of shares sellers are offering at the given ask price.',
          ),
          T: type('string').describe('The exchange symbol that this item is traded under.'),
          'X?': type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          'c?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          'f?': type('number.integer').describe(
            'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          ),
          'i?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The indicator code.',
            ),
          )
            .array()
            .describe(
              'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
            ),
          'p?': type('number').describe('The bid price.'),
          q: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          's?': type('number.integer').describe(
            'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
          ),
          t: type('number.integer').describe(
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          ),
          'x?': type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          y: type('number.integer').describe(
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          ),
          'z?': type('number.integer').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
        }),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastTradeOptionsTicker: t.procedure
    .input(type({ optionsTicker: 'string' }))
    .output(
      type({
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type({
          T: type('string').describe('The exchange symbol that this item is traded under.'),
          'c?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
            ),
          'e?': type('number.integer').describe('The trade correction indicator.'),
          'f?': type('number.integer').describe(
            'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          ),
          i: type('string').describe(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          ),
          p: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          q: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          'r?': type('number.integer').describe(
            'The ID for the Trade Reporting Facility where the trade took place.',
          ),
          's?': type('number').describe('The size of a trade (also known as volume).'),
          t: type('number.integer').describe(
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          ),
          x: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          y: type('number.integer').describe(
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          ),
          'z?': type('number.integer').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
        }),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LastTradeStocksTicker: t.procedure
    .input(type({ stocksTicker: 'string' }))
    .output(
      type({
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type({
          T: type('string').describe('The exchange symbol that this item is traded under.'),
          'c?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The condition code.',
            ),
          )
            .array()
            .describe(
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
            ),
          ds: type('string').describe(
            'The size of the trade including the fractional component. This is represented as a decimal string.',
          ),
          'e?': type('number.integer').describe('The trade correction indicator.'),
          'f?': type('number.integer').describe(
            'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
          ),
          i: type('string').describe(
            'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          ),
          p: type('number').describe(
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
          ),
          q: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
            ),
          'r?': type('number.integer').describe(
            'The ID for the Trade Reporting Facility where the trade took place.',
          ),
          's?': type('number').describe('The size of a trade (also known as volume).'),
          t: type('number.integer').describe(
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
          ),
          x: type('number.integer').describe(
            'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          ),
          y: type('number.integer').describe(
            'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
          ),
          'z?': type('number.integer').describe(
            'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          ),
        }),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ReferenceNews: t.procedure
    .input(
      type({
        'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
        'published_utc?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'ticker.gte?': type('string').describe(
          'The exchange symbol that this item is traded under.',
        ),
        'ticker.gt?': type('string').describe(
          'The exchange symbol that this item is traded under.',
        ),
        'ticker.lte?': type('string').describe(
          'The exchange symbol that this item is traded under.',
        ),
        'ticker.lt?': type('string').describe(
          'The exchange symbol that this item is traded under.',
        ),
        'published_utc.gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'published_utc.gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'published_utc.lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'published_utc.lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?': "'published_utc'",
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'amp_url?': type('string').describe(
              'The mobile friendly Accelerated Mobile Page (AMP) URL.',
            ),
            article_url: type('string').describe('A link to the news article.'),
            author: type('string').describe("The article's author."),
            'description?': type('string').describe('A description of the article.'),
            id: type('string').describe('Unique identifier for the article.'),
            'image_url?': type('string').describe("The article's image URL."),
            'insights?': type(
              type({
                sentiment: type("'positive' | 'neutral' | 'negative'").describe(
                  'The sentiment of the insight.',
                ),
                sentiment_reasoning: type('string').describe('The reasoning behind the sentiment.'),
                ticker: type('string').describe('The ticker symbol associated with the insight.'),
              }),
            )
              .array()
              .describe('The insights related to the article.'),
            'keywords?': type('string[]').describe(
              'The keywords associated with the article (which will vary depending on\nthe publishing source).',
            ),
            published_utc: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The UTC date and time when the article was published, formatted in RFC3339 standard (e.g. YYYY-MM-DDTHH:MM:SSZ).',
            ),
            publisher: type({
              'favicon_url?': type('string').describe("The publisher's homepage favicon URL."),
              homepage_url: type('string').describe("The publisher's homepage URL."),
              logo_url: type('string').describe("The publisher's logo URL."),
              name: type('string').describe("The publisher's name."),
            }).describe(
              "Details the source of the news article, including the publisher's name, logo, and homepage URLs. This information helps users identify and access the original source of news content.",
            ),
            tickers: type(
              type('string').describe('The exchange symbol that this item is traded under.'),
            )
              .array()
              .describe('The ticker symbols associated with the article.'),
            title: type('string').describe('The title of the news article.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickers: t.procedure
    .input(type({ 'tickers?': 'string[]' }))
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          'tickers?': type(
            type({
              day: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent daily bar for this ticker.'),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              lastTrade: type({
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
                s: type('number').describe('The size (volume) of the trade.'),
                t: type('number.integer').describe(
                  'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                ),
                x: type('number.integer').describe(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                ),
              }).describe('The most recent trade for this ticker.'),
              min: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent minute bar for this ticker.'),
              prevDay: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe("The previous day's bar for this ticker."),
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              todaysChange: type('number').describe(
                'The value of the change from the previous day.',
              ),
              todaysChangePerc: type('number').describe(
                'The percentage change since the previous day.',
              ),
              updated: type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTicker: t.procedure
    .input(type({ ticker: 'string' }))
    .output(
      type(
        type(
          type({ status: type('string').describe("The status of this request's response.") }),
        ).and(
          type({ request_id: type('string').describe('A request id assigned by the server.') }),
        ),
      ).and(
        type({
          'ticker?': type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent daily bar for this ticker.'),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastTrade: type({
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
              s: type('number').describe('The size (volume) of the trade.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
              ),
              x: type('number.integer').describe(
                'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
              ),
            }).describe('The most recent trade for this ticker.'),
            min: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }).describe('Contains the requested snapshot data for the specified ticker.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBook: t.procedure
    .input(type({ ticker: 'string' }))
    .output(
      type(type('string').describe("The status of this request's response.")).and(
        type({
          'data?': type({
            askCount: type('number').describe('The combined total number of asks in the book.'),
            asks: type(
              type({
                p: type('number').describe('The price of this book level.'),
                x: type({}).describe(
                  'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                ),
              }),
            ).array(),
            bidCount: type('number').describe('The combined total number of bids in the book.'),
            bids: type(
              type({
                p: type('number').describe('The price of this book level.'),
                x: type({}).describe(
                  'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
                ),
              }),
            ).array(),
            spread: type('number').describe(
              'The difference between the best bid and the best ask price across exchanges.',
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsCryptoDirection: t.procedure
    .input(type({ direction: "'gainers' | 'losers'" }))
    .output(
      type(type('string').describe("The status of this request's response.")).and(
        type({
          'tickers?': type(
            type({
              day: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent daily bar for this ticker.'),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              lastTrade: type({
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
                s: type('number').describe('The size (volume) of the trade.'),
                t: type('number.integer').describe(
                  'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
                ),
                x: type('number.integer').describe(
                  'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
                ),
              }).describe('The most recent trade for this ticker.'),
              min: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent minute bar for this ticker.'),
              prevDay: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe("The previous day's bar for this ticker."),
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              todaysChange: type('number').describe(
                'The value of the change from the previous day.',
              ),
              todaysChangePerc: type('number').describe(
                'The percentage change since the previous day.',
              ),
              updated: type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsForexTickers: t.procedure
    .input(type({ 'tickers?': 'string[]' }))
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          'tickers?': type(
            type({
              day: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
              }).describe(
                'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
              ),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              lastQuote: type({
                a: type('number').describe('The ask price.'),
                b: type('number').describe('The bid price.'),
                t: type('number.integer').describe(
                  'The millisecond accuracy timestamp of the quote.',
                ),
                x: type('number.integer').describe('The exchange ID on which this quote happened.'),
              }).describe('The most recent quote for this ticker.'),
              min: type({
                'c?': type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                'h?': type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                'l?': type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                'n?': type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                'o?': type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                't?': type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                'v?': type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
              }).describe('The most recent minute bar for this ticker.'),
              prevDay: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe(
                "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              ),
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              todaysChange: type('number').describe(
                'The value of the change from the previous day.',
              ),
              todaysChangePerc: type('number').describe(
                'The percentage change since the previous day.',
              ),
              updated: type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsForexTickersTicker: t.procedure
    .input(type({ ticker: 'string' }))
    .output(
      type(
        type(
          type({ status: type('string').describe("The status of this request's response.") }),
        ).and(
          type({ request_id: type('string').describe('A request id assigned by the server.') }),
        ),
      ).and(
        type({
          'ticker?': type({
            day: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe(
              'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
            ),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            lastQuote: type({
              a: type('number').describe('The ask price.'),
              b: type('number').describe('The bid price.'),
              t: type('number.integer').describe(
                'The millisecond accuracy timestamp of the quote.',
              ),
              x: type('number.integer').describe('The exchange ID on which this quote happened.'),
            }).describe('The most recent quote for this ticker.'),
            min: type({
              'c?': type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'h?': type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              'l?': type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              'n?': type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              'o?': type('number').describe(
                'The open price for the symbol in the given time period.',
              ),
              't?': type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              'v?': type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
            }).describe('The most recent minute bar for this ticker.'),
            prevDay: type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe(
              "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            todaysChange: type('number').describe('The value of the change from the previous day.'),
            todaysChangePerc: type('number').describe(
              'The percentage change since the previous day.',
            ),
            updated: type('number.integer').describe('The last updated timestamp.'),
          }).describe('Contains the requested snapshot data for the specified ticker.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleGlobalMarketsForexDirection: t.procedure
    .input(type({ direction: "'gainers' | 'losers'" }))
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          'tickers?': type(
            type({
              day: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
              }).describe(
                'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
              ),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              lastQuote: type({
                a: type('number').describe('The ask price.'),
                b: type('number').describe('The bid price.'),
                t: type('number.integer').describe(
                  'The millisecond accuracy timestamp of the quote.',
                ),
                x: type('number.integer').describe('The exchange ID on which this quote happened.'),
              }).describe('The most recent quote for this ticker.'),
              min: type({
                'c?': type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                'h?': type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                'l?': type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                'n?': type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                'o?': type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                't?': type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                'v?': type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
              }).describe('The most recent minute bar for this ticker.'),
              prevDay: type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe(
                "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
              ),
              ticker: type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              todaysChange: type('number').describe(
                'The value of the change from the previous day.',
              ),
              todaysChangePerc: type('number').describe(
                'The percentage change since the previous day.',
              ),
              updated: type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksTickers: t.procedure
    .input(type({ 'tickers?': 'string[]', 'include_otc?': 'boolean' }))
    .output(
      type(
        type({
          'count?': type('number.integer').describe(
            'The total number of results for this request.',
          ),
          status: type('string').describe("The status of this request's response."),
        }),
      ).and(
        type({
          'tickers?': type(
            type({
              'day?': type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                'dv?': type('string').describe(
                  'The volume including fractional shares, respresented as a string.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent daily bar for this ticker.'),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              'lastQuote?': type({
                P: type('number').describe('The ask price.'),
                S: type('number.integer').describe('The ask size in lots.'),
                p: type('number').describe('The bid price.'),
                s: type('number.integer').describe('The bid size in lots.'),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
              }).describe(
                'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
              ),
              'lastTrade?': type({
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ds: type('string').describe(
                  'The size of the trade including fractional shares, respresented as a string.',
                ),
                i: type('string').describe(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
                p: type('number').describe(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
                s: type('number.integer').describe('The size (volume) of the trade.'),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
                x: type('number.integer').describe(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              }).describe(
                'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
              ),
              'min?': type({
                av: type('number.integer').describe('The accumulated volume.'),
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                dav: type('string').describe(
                  'The accumulated volume including fractional shares, respresented as a string.',
                ),
                'dv?': type('string').describe(
                  'The volume including fractional shares, respresented as a string.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent minute bar for this ticker.'),
              'prevDay?': type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe("The previous day's bar for this ticker."),
              'ticker?': type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              'todaysChange?': type('number').describe(
                'The value of the change from the previous day.',
              ),
              'todaysChangePerc?': type('number').describe(
                'The percentage change since the previous day.',
              ),
              'updated?': type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksTickersStocksTicker: t.procedure
    .input(type({ stocksTicker: 'string' }))
    .output(
      type(
        type(
          type({ status: type('string').describe("The status of this request's response.") }),
        ).and(
          type({ request_id: type('string').describe('A request id assigned by the server.') }),
        ),
      ).and(
        type({
          'ticker?': type({
            'day?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent daily bar for this ticker.'),
            'fmv?': type('number').describe(
              'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            'lastQuote?': type({
              P: type('number').describe('The ask price.'),
              S: type('number.integer').describe('The ask size in lots.'),
              p: type('number').describe('The bid price.'),
              s: type('number.integer').describe('The bid size in lots.'),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
            }).describe(
              'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
            ),
            'lastTrade?': type({
              c: type(type('number.integer').describe('The condition code.'))
                .array()
                .describe(
                  'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                ),
              ds: type('string').describe(
                'The size of the trade including fractional shares, respresented as a string.',
              ),
              i: type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
              ),
              p: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
              ),
              s: type('number.integer').describe('The size (volume) of the trade.'),
              t: type('number.integer').describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
              ),
              x: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
            }).describe(
              'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
            ),
            'min?': type({
              av: type('number.integer').describe('The accumulated volume.'),
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              dav: type('string').describe(
                'The accumulated volume including fractional shares, respresented as a string.',
              ),
              'dv?': type('string').describe(
                'The volume including fractional shares, respresented as a string.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              n: type('number.integer').describe(
                'The number of transactions in the aggregate window.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              t: type('number.integer').describe(
                'The Unix millisecond timestamp for the start of the aggregate window.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe('The most recent minute bar for this ticker.'),
            'prevDay?': type({
              c: type('number').describe(
                'The close price for the symbol in the given time period.',
              ),
              h: type('number').describe(
                'The highest price for the symbol in the given time period.',
              ),
              l: type('number').describe(
                'The lowest price for the symbol in the given time period.',
              ),
              o: type('number').describe('The open price for the symbol in the given time period.'),
              'otc?': type('boolean').describe(
                'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
              ),
              v: type('number').describe(
                'The trading volume of the symbol in the given time period.',
              ),
              vw: type('number').describe('The volume weighted average price.'),
            }).describe("The previous day's bar for this ticker."),
            'ticker?': type('string').describe(
              'The exchange symbol that this item is traded under.',
            ),
            'todaysChange?': type('number').describe(
              'The value of the change from the previous day.',
            ),
            'todaysChangePerc?': type('number').describe(
              'The percentage change since the previous day.',
            ),
            'updated?': type('number.integer').describe('The last updated timestamp.'),
          }).describe('Contains the requested snapshot data for the specified ticker.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SnapshotLocaleUsMarketsStocksDirection: t.procedure
    .input(type({ direction: "'gainers' | 'losers'", 'include_otc?': 'boolean' }))
    .output(
      type(type({ status: type('string').describe("The status of this request's response.") })).and(
        type({
          'tickers?': type(
            type({
              'day?': type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                'dv?': type('string').describe(
                  'The volume including fractional shares, respresented as a string.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent daily bar for this ticker.'),
              'fmv?': type('number').describe(
                'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
              ),
              'lastQuote?': type({
                P: type('number').describe('The ask price.'),
                S: type('number.integer').describe('The ask size in lots.'),
                p: type('number').describe('The bid price.'),
                s: type('number.integer').describe('The bid size in lots.'),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
              }).describe(
                'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
              ),
              'lastTrade?': type({
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                ds: type('string').describe(
                  'The size of the trade including fractional shares, respresented as a string.',
                ),
                i: type('string').describe(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
                p: type('number').describe(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
                s: type('number.integer').describe('The size (volume) of the trade.'),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
                x: type('number.integer').describe(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
              }).describe(
                'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
              ),
              'min?': type({
                av: type('number.integer').describe('The accumulated volume.'),
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                dav: type('string').describe(
                  'The accumulated volume including fractional shares, respresented as a string.',
                ),
                'dv?': type('string').describe(
                  'The volume including fractional shares, respresented as a string.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                n: type('number.integer').describe(
                  'The number of transactions in the aggregate window.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                t: type('number.integer').describe(
                  'The Unix millisecond timestamp for the start of the aggregate window.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe('The most recent minute bar for this ticker.'),
              'prevDay?': type({
                c: type('number').describe(
                  'The close price for the symbol in the given time period.',
                ),
                h: type('number').describe(
                  'The highest price for the symbol in the given time period.',
                ),
                l: type('number').describe(
                  'The lowest price for the symbol in the given time period.',
                ),
                o: type('number').describe(
                  'The open price for the symbol in the given time period.',
                ),
                'otc?': type('boolean').describe(
                  'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
                ),
                v: type('number').describe(
                  'The trading volume of the symbol in the given time period.',
                ),
                vw: type('number').describe('The volume weighted average price.'),
              }).describe("The previous day's bar for this ticker."),
              'ticker?': type('string').describe(
                'The exchange symbol that this item is traded under.',
              ),
              'todaysChange?': type('number').describe(
                'The value of the change from the previous day.',
              ),
              'todaysChangePerc?': type('number').describe(
                'The percentage change since the previous day.',
              ),
              'updated?': type('number.integer').describe('The last updated timestamp.'),
            }),
          )
            .array()
            .describe('An array of snapshot data for the specified tickers.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TicksStocksNbboTickerDate: t.procedure
    .input(
      type({
        ticker: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp?': 'number.integer',
        'timestampLimit?': 'number.integer',
        'reverse?': 'boolean',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(
        type({
          'db_latency?': type('number.integer').describe(
            'Latency in milliseconds for the query results from the database.',
          ),
          'results_count?': type('number.integer').describe(
            'The total number of results for this request.',
          ),
          'success?': type('boolean').describe(
            'Whether or not this query was executed successfully.',
          ),
          'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          'results?': type(
            type(
              type({
                T: type('string').describe('The exchange symbol that this item is traded under.'),
                f: type('number.integer').describe(
                  'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                ),
                q: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                  ),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
                y: type('number.integer').describe(
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                ),
              }),
            ).and(
              type({
                P: type('number').describe('The ask price.'),
                S: type('number.integer').describe(
                  'The ask size. This represents the number of shares sellers are offering at the given ask price.',
                ),
                X: type('number.integer').describe(
                  'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                i: type(type('number.integer').describe('The indicator code.\n'))
                  .array()
                  .describe(
                    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
                  ),
                p: type('number').describe('The bid price.'),
                s: type('number.integer').describe(
                  'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
                ),
                x: type('number.integer').describe(
                  'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
                z: type('number.integer').describe(
                  'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                ),
              }),
            ),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TicksStocksTradesTickerDate: t.procedure
    .input(
      type({
        ticker: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp?': 'number.integer',
        'timestampLimit?': 'number.integer',
        'reverse?': 'boolean',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type(
        type({
          'db_latency?': type('number.integer').describe(
            'Latency in milliseconds for the query results from the database.',
          ),
          'results_count?': type('number.integer').describe(
            'The total number of results for this request.',
          ),
          'success?': type('boolean').describe(
            'Whether or not this query was executed successfully.',
          ),
          'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
        }),
      ).and(
        type({
          'results?': type(
            type(
              type({
                T: type('string').describe('The exchange symbol that this item is traded under.'),
                f: type('number.integer').describe(
                  'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
                ),
                q: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
                  ),
                t: type('number.integer').describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
                ),
                y: type('number.integer').describe(
                  'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
                ),
              }),
            ).and(
              type({
                c: type(type('number.integer').describe('The condition code.'))
                  .array()
                  .describe(
                    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
                  ),
                e: type('number.integer').describe('The trade correction indicator.\n'),
                i: type('string').describe(
                  'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
                ),
                p: type('number').describe(
                  'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
                ),
                r: type('number.integer').describe(
                  'The ID for the Trade Reporting Facility where the trade took place.\n',
                ),
                s: type('number').describe('The size of a trade (also known as volume).\n'),
                x: type('number.integer').describe(
                  'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
                ),
                z: type('number.integer').describe(
                  'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
                ),
              }),
            ),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
