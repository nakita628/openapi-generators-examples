import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3QuotesFxTicker: t.procedure
    .input(
      type({
        fxTicker: 'string',
        'timestamp?': 'string',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
        'sort?': "'timestamp'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
            'ask_price?': type('number').describe('The ask price.'),
            'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
            'bid_price?': type('number').describe('The bid price.'),
            participant_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the quote was generated at the exchange.',
              ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3QuotesOptionsTicker: t.procedure
    .input(
      type({
        optionsTicker: 'string',
        'timestamp?': 'string',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
        'sort?': "'timestamp'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
            'ask_price?': type('number').describe('The ask price.'),
            'ask_size?': type('number').describe(
              'The ask size. This represents the number of contracts sellers are offering at the given ask price.',
            ),
            'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
            'bid_price?': type('number').describe('The bid price.'),
            'bid_size?': type('number').describe(
              'The bid size. This represents the number of contracts buyers are bidding for at the given bid price.',
            ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
              ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3QuotesStockTicker: t.procedure
    .input(
      type({
        stockTicker: 'string',
        'timestamp?': 'string',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
        'sort?': "'timestamp'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'ask_exchange?': type('number.integer').describe('The ask exchange ID'),
            'ask_price?': type('number').describe('The ask price.'),
            'ask_size?': type('number').describe(
              'The ask size. This represents the number of shares sellers are offering at the given ask price.',
            ),
            'bid_exchange?': type('number.integer').describe('The bid exchange ID'),
            'bid_price?': type('number').describe('The bid price.'),
            'bid_size?': type('number').describe(
              'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
            ),
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            'indicators?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The indicator code.',
              ),
            )
              .array()
              .describe(
                'A list of indicator codes. See the [Conditions and Indicators](https://massive.com/glossary/conditions-indicators) glossary for what each code means.',
              ),
            participant_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
              ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which quote events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
              ),
            'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            ),
            'trf_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this quote.',
              ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ReferenceConditions: t.procedure
    .input(
      type({
        'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx'").describe(
          'An identifier for a group of similar financial instruments.',
        ),
        'data_type?': type("'trade' | 'bbo' | 'nbbo'").describe(
          'The type of financial data represented by a data model.',
        ),
        'id?': type('number.integer').describe(
          'An identifier used by Massive for this condition. Unique per data type.',
        ),
        'sip?': type("'CTA' | 'UTP' | 'OPRA'").describe('One of the SIPs.'),
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?': "'asset_class' | 'id' | 'type' | 'name' | 'data_types' | 'legacy'",
      }),
    )
    .output(
      type({
        count: type('number.integer').describe('The total number of results for this request.'),
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request ID assigned by the server.'),
        results: type(
          type({
            'abbreviation?': type('string').describe(
              'A commonly-used abbreviation for this condition.',
            ),
            asset_class: type("'stocks' | 'options' | 'crypto' | 'fx'").describe(
              'An identifier for a group of similar financial instruments.',
            ),
            data_types: type(
              type("'trade' | 'bbo' | 'nbbo'").describe(
                'The type of financial data represented by a data model.',
              ),
            )
              .array()
              .describe('Data types that this condition applies to.'),
            'description?': type('string').describe(
              'A short description of the semantics of this condition.',
            ),
            'exchange?': type('number.integer').describe(
              'If present, mapping this condition from a Massive code to a SIP symbol depends on this attribute.\nIn other words, data with this condition attached comes exclusively from the given exchange.',
            ),
            id: type('number.integer').describe(
              'An identifier used by Massive for this condition. Unique per data type.',
            ),
            'legacy?': type('boolean').describe(
              "If true, this condition is from an old version of the SIPs' specs and no longer is used.\nOther conditions may or may not reuse the same symbol as this one.",
            ),
            name: type('string').describe('The name of this condition.'),
            sip_mapping: type({
              'CTA?': type('string').describe(
                'Condition code from the Consolidated Tape Association (CTA).',
              ),
              'OPRA?': type('string').describe(
                'Condition code from the Options Price Reporting Authority (OPRA).',
              ),
              'UTP?': type('string').describe('Condition code from UTP Plan (UTP).'),
            }).describe(
              'A comprehensive mapping that translates condition codes from individual SIPs (CTA, OPRA, UTP) to a unified code used by Massive. This facilitates consistent interpretation and application of market data conditions across different data streams, ensuring that users can accurately apply these conditions to their data analysis and reporting.',
            ),
            type: type(
              "'sale_condition' | 'quote_condition' | 'sip_generated_flag' | 'financial_status_indicator' | 'short_sale_restriction_indicator' | 'settlement_condition' | 'market_condition' | 'trade_thru_exempt'",
            ).describe('An identifier for a collection of related conditions.'),
            'update_rules?': type({
              consolidated: type({
                updates_high_low: type('boolean').describe(
                  'Whether or not trades with this condition update the high/low.',
                ),
                updates_open_close: type('boolean').describe(
                  'Whether or not trades with this condition update the open/close.',
                ),
                updates_volume: type('boolean').describe(
                  'Whether or not trades with this condition update the volume.',
                ),
              }).describe('Describes aggregation rules on a consolidated (all exchanges) basis.'),
              market_center: type({
                updates_high_low: type('boolean').describe(
                  'Whether or not trades with this condition update the high/low.',
                ),
                updates_open_close: type('boolean').describe(
                  'Whether or not trades with this condition update the open/close.',
                ),
                updates_volume: type('boolean').describe(
                  'Whether or not trades with this condition update the volume.',
                ),
              }).describe('Describes aggregation rules on a per-market-center basis.'),
            }).describe('A list of aggregation rules.'),
          }).describe(
            'A condition generally refers to any extra information passed in a trade or a quote. These conditions\nmay or may not affect the behavior of aggregates.',
          ),
        )
          .array()
          .describe('An array of conditions that match your query.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ReferenceDividends: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ex_dividend_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'frequency?': '0 | 1 | 2 | 4 | 12 | 24 | 52',
        'cash_amount?': 'number',
        'dividend_type?': type("'CD' | 'SC' | 'LT' | 'ST'").describe(
          'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
        ),
        'ticker.gte?': 'string',
        'ticker.gt?': 'string',
        'ticker.lte?': 'string',
        'ticker.lt?': 'string',
        'ex_dividend_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ex_dividend_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ex_dividend_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ex_dividend_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'record_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'declaration_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pay_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cash_amount.gte?': 'number',
        'cash_amount.gt?': 'number',
        'cash_amount.lte?': 'number',
        'cash_amount.lt?': 'number',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?':
          "'ex_dividend_date' | 'pay_date' | 'declaration_date' | 'record_date' | 'cash_amount' | 'ticker'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            cash_amount: type('number').describe(
              'The cash amount of the dividend per share owned.',
            ),
            'currency?': type('string').describe('The currency in which the dividend is paid.'),
            'declaration_date?': type('string').describe(
              'The date that the dividend was announced.',
            ),
            dividend_type: type("'CD' | 'SC' | 'LT' | 'ST'").describe(
              'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
            ),
            ex_dividend_date: type('string').describe(
              'The date that the stock first trades without the dividend, determined by the exchange.',
            ),
            frequency: type('number.integer').describe(
              'The number of times per year the dividend is paid out. Possible values are 0 (one-time), 1 (annually), 2 (bi-annually), 4 (quarterly), 12 (monthly), 24 (bi-monthly), and 52 (weekly).',
            ),
            id: type('string').describe('The unique identifier of the dividend.'),
            'pay_date?': type('string').describe('The date that the dividend is paid out.'),
            'record_date?': type('string').describe(
              'The date that the stock must be held to receive the dividend, set by the company.',
            ),
            ticker: type('string').describe('The ticker symbol of the dividend.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
      }).describe('A list of dividends.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ReferenceExchanges: t.procedure
    .input(
      type({
        'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx' | 'futures'").describe(
          'An identifier for a group of similar financial instruments.',
        ),
        'locale?': type("'us' | 'global'").describe('An identifier for a geographical location.'),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        request_id: type('string').describe('A request ID assigned by the server.'),
        'results?': type(
          type({
            'acronym?': type('string').describe('A commonly used abbreviation for this exchange.'),
            asset_class: type("'stocks' | 'options' | 'crypto' | 'fx' | 'futures'").describe(
              'An identifier for a group of similar financial instruments.',
            ),
            id: type('number.integer').describe(
              'A unique identifier used by Massive for this exchange.',
            ),
            locale: type("'us' | 'global'").describe('An identifier for a geographical location.'),
            'mic?': type('string').describe(
              'The Market Identifier Code of this exchange (see ISO 10383).',
            ),
            name: type('string').describe('Name of this exchange.'),
            'operating_mic?': type('string').describe(
              'The MIC of the entity that operates this exchange.',
            ),
            'participant_id?': type('string').describe(
              "The ID used by SIP's to represent this exchange.",
            ),
            type: type("'exchange' | 'TRF' | 'SIP'").describe('Represents the type of exchange.'),
            'url?': type('string').describe("A link to this exchange's website, if one exists."),
          }).describe('An entity that reports trades.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ReferenceOptionsContracts: t.procedure
    .input(
      type({
        'underlying_ticker?': 'string',
        'ticker?': 'string',
        'contract_type?': "'call' | 'put'",
        'expiration_date?': 'string',
        'as_of?': 'string',
        'strike_price?': 'number',
        'expired?': 'boolean',
        'underlying_ticker.gte?': 'string',
        'underlying_ticker.gt?': 'string',
        'underlying_ticker.lte?': 'string',
        'underlying_ticker.lt?': 'string',
        'expiration_date.gte?': 'string',
        'expiration_date.gt?': 'string',
        'expiration_date.lte?': 'string',
        'expiration_date.lt?': 'string',
        'strike_price.gte?': 'number',
        'strike_price.gt?': 'number',
        'strike_price.lte?': 'number',
        'strike_price.lt?': 'number',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?': "'ticker' | 'underlying_ticker' | 'expiration_date' | 'strike_price'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'additional_underlyings?': type(
              type({
                'amount?': type('number').describe(
                  'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
                ),
                'type?': type('string').describe(
                  'The type of the additional underlying asset, either equity or currency.',
                ),
                'underlying?': type('string').describe(
                  'The name of the additional underlying asset.',
                ),
              }),
            )
              .array()
              .describe(
                'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
              ),
            'cfi?': type('string').describe(
              'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
            ),
            'company_ticker?': type('string').describe(
              'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
            ),
            'contract_type?': type('string').describe(
              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
            ),
            'correction?': type('number.integer').describe(
              'The correction number for this option contract.',
            ),
            'exercise_style?': type("'american' | 'european' | 'bermudan'").describe(
              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
            ),
            'expiration_date?': type('string').describe(
              "The contract's expiration date in YYYY-MM-DD format.",
            ),
            'metric?': type('string').describe(
              'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
            ),
            'primary_exchange?': type('string').describe(
              'The MIC code of the primary exchange that this contract is listed on.',
            ),
            'report_time?': type("'AM' | 'PM'").describe(
              'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
            ),
            'reporting_period?': type('string').describe(
              'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
            ),
            'scale?': type('number.integer').describe(
              'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
            ),
            'shares_per_contract?': type('number').describe(
              'The number of shares per contract for this contract.',
            ),
            'strike_price?': type('number').describe('The strike price of the option contract.'),
            'ticker?': type('string').describe('The ticker for the option contract.'),
            'type?': type("'standard' | 'binary'").describe(
              'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
            ),
            'underlying_ticker?': type('string').describe(
              'The underlying ticker that the option contract relates to.',
            ),
            'underlying_type?': type("'kpi' | 'equity'").describe(
              'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
            ),
          }).describe('Contains the requested data for the specified options contract.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ReferenceOptionsContractsOptionsTicker: t.procedure
    .input(type({ options_ticker: 'string', 'as_of?': 'string' }))
    .output(
      type({
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type({
          'additional_underlyings?': type(
            type({
              'amount?': type('number').describe(
                'The number of shares per contract of the additional underlying, or the cash-in-lieu amount of the currency.',
              ),
              'type?': type('string').describe(
                'The type of the additional underlying asset, either equity or currency.',
              ),
              'underlying?': type('string').describe(
                'The name of the additional underlying asset.',
              ),
            }),
          )
            .array()
            .describe(
              'If an option contract has additional underlyings or deliverables associated with it, they will appear here.\nSee <a rel="noopener noreferrer nofollow" target="_blank" href="https://www.optionseducation.org/referencelibrary/faq/splits-mergers-spinoffs-bankruptcies">here</a> for some examples of what might cause a contract to have additional underlyings.',
            ),
          'cfi?': type('string').describe(
            'The 6 letter CFI code of the contract (defined in <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/ISO_10962">ISO 10962</a>)',
          ),
          'company_ticker?': type('string').describe(
            'KPI binary options only. The ticker of the company the KPI belongs to, like NFLX.',
          ),
          'contract_type?': type('string').describe(
            'The type of contract. Can be "put", "call", or in some rare cases, "other".',
          ),
          'correction?': type('number.integer').describe(
            'The correction number for this option contract.',
          ),
          'exercise_style?': type("'american' | 'european' | 'bermudan'").describe(
            'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
          ),
          'expiration_date?': type('string').describe(
            "The contract's expiration date in YYYY-MM-DD format.",
          ),
          'metric?': type('string').describe(
            'KPI binary options only. The KPI the contract settles on, like "Earnings Per Share ($/share)".',
          ),
          'primary_exchange?': type('string').describe(
            'The MIC code of the primary exchange that this contract is listed on.',
          ),
          'report_time?': type("'AM' | 'PM'").describe(
            'KPI binary options only. AM if the company reports before the market opens, PM if after it closes.',
          ),
          'reporting_period?': type('string').describe(
            'KPI binary options only. The fiscal period the KPI is for, like 2026Q3.',
          ),
          'scale?': type('number.integer').describe(
            'KPI binary options only. The KPI value divided by scale gives the strike price, like 1000000000 for a KPI in billions. A negative scale means an inverted KPI, like Loss Per Share.',
          ),
          'shares_per_contract?': type('number').describe(
            'The number of shares per contract for this contract.',
          ),
          'strike_price?': type('number').describe('The strike price of the option contract.'),
          'ticker?': type('string').describe('The ticker for the option contract.'),
          'type?': type("'standard' | 'binary'").describe(
            'The type of option contract: standard or binary. It can be missing, for example on contracts listed before this field was added, so a missing type says nothing about the contract.',
          ),
          'underlying_ticker?': type('string').describe(
            'The underlying ticker that the option contract relates to.',
          ),
          'underlying_type?': type("'kpi' | 'equity'").describe(
            'What the contract is based on: kpi on Cboe KPI binary options, equity on NYSE American equity binary options (roots that start with B1). Missing on other contracts for now.',
          ),
        }).describe('Contains the requested data for the specified options contract.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ReferenceSplits: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'execution_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'reverse_split?': 'boolean | null',
        'ticker.gte?': 'string',
        'ticker.gt?': 'string',
        'ticker.lte?': 'string',
        'ticker.lt?': 'string',
        'execution_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'execution_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'execution_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'execution_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?': "'execution_date' | 'ticker'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            execution_date: type('string').describe(
              'The execution date of the stock split. On this date the stock split was applied.',
            ),
            id: type('string').describe('The unique identifier for this stock split.'),
            split_from: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The second number in the split ratio.\n\nFor example: In a 2-for-1 split, split_from would be 1.',
              ),
            split_to: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The first number in the split ratio.\n\nFor example: In a 2-for-1 split, split_to would be 2.',
              ),
            ticker: type('string').describe('The ticker symbol of the stock split.'),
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
  getV3ReferenceTickers: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'type?': type.enumerated(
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
        ),
        'market?': "'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'",
        'exchange?': 'string',
        'cusip?': 'string',
        'cik?': 'string',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'search?': 'string',
        'active?': 'boolean',
        'ticker.gte?': 'string',
        'ticker.gt?': 'string',
        'ticker.lte?': 'string',
        'ticker.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'sort?':
          "'ticker' | 'name' | 'market' | 'locale' | 'primary_exchange' | 'type' | 'currency_symbol' | 'currency_name' | 'base_currency_symbol' | 'base_currency_name' | 'cik' | 'composite_figi' | 'share_class_figi' | 'last_updated_utc' | 'delisted_utc'",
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
            'active?': type('boolean').describe(
              'Whether or not the asset is actively traded. False means the asset has been delisted.',
            ),
            'base_currency_name?': type('string').describe(
              'The name of the currency that this asset is priced against.',
            ),
            'base_currency_symbol?': type('string').describe(
              'The ISO 4217 code of the currency that this asset is priced against.',
            ),
            'cik?': type('string').describe(
              'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
            ),
            'composite_figi?': type('string').describe(
              'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            ),
            'currency_name?': type('string').describe(
              'The name of the currency that this asset is traded with.',
            ),
            'currency_symbol?': type('string').describe(
              'The ISO 4217 code of the currency that this asset is traded with.',
            ),
            'delisted_utc?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The last date that the asset was traded.'),
            'last_updated_utc?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The information is accurate up to this time.'),
            locale: type("'us' | 'global'").describe('The locale of the asset.'),
            market: type("'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'").describe(
              'The market type of the asset.',
            ),
            name: type('string').describe(
              'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
            ),
            'primary_exchange?': type('string').describe(
              'The ISO code of the primary listing exchange for this asset.',
            ),
            'share_class_figi?': type('string').describe(
              'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
            ),
            ticker: type('string').describe('The exchange symbol that this item is traded under.'),
            'type?': type('string').describe(
              'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
            ),
          }),
        )
          .array()
          .describe(
            'An array of tickers that match your query.\n\nNote: Although you can query by CUSIP, due to legal reasons we do not return the CUSIP in the response.',
          ),
        'status?': type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ReferenceTickersTypes: t.procedure
    .input(
      type({
        'asset_class?': type("'stocks' | 'options' | 'crypto' | 'fx' | 'indices'").describe(
          'An identifier for a group of similar financial instruments.',
        ),
        'locale?': type("'us' | 'global'").describe('An identifier for a geographical location.'),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        request_id: type('string').describe('A request ID assigned by the server.'),
        'results?': type(
          type({
            asset_class: type("'stocks' | 'options' | 'crypto' | 'fx' | 'indices'").describe(
              'An identifier for a group of similar financial instruments.',
            ),
            code: type('string').describe('A code used by Massive to refer to this ticker type.'),
            description: type('string').describe('A short description of this ticker type.'),
            locale: type("'us' | 'global'").describe('An identifier for a geographical location.'),
          }).describe('Describes the type of financial instrument represented by a ticker.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ReferenceTickersTicker: t.procedure
    .input(
      type({
        ticker: 'string',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe('The total number of results for this request.'),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type({
          active: type('boolean').describe(
            'Whether or not the asset is actively traded. False means the asset has been delisted.',
          ),
          'address?': type({
            'address1?': type('string').describe(
              "The first line of the company's headquarters address.",
            ),
            'address2?': type('string').describe(
              "The second line of the company's headquarters address, if applicable.",
            ),
            'city?': type('string').describe("The city of the company's headquarters address."),
            'postal_code?': type('string').describe(
              "The postal code of the company's headquarters address.",
            ),
            'state?': type('string').describe("The state of the company's headquarters address."),
          }).describe('Company headquarters address details.'),
          'branding?': type({
            'icon_url?': type('string').describe(
              "A link to this ticker's company's icon. Icon's are generally smaller, square images that represent the company at a glance.\nNote that you must provide an API key when accessing this URL. See the \"Authentication\" section at the top of this page for more details.",
            ),
            'logo_url?': type('string').describe(
              'A link to this ticker\'s company\'s logo.\nNote that you must provide an API key when accessing this URL. See the "Authentication" section at the top of this page for more details.',
            ),
          }).describe('Provides URLs aiding in visual identification.'),
          'cik?': type('string').describe(
            'The CIK number for this ticker. Find more information [here](https://en.wikipedia.org/wiki/Central_Index_Key).',
          ),
          'composite_figi?': type('string').describe(
            'The composite OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
          ),
          currency_name: type('string').describe(
            'The name of the currency that this asset is traded with.',
          ),
          'delisted_utc?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The last date that the asset was traded.'),
          'description?': type('string').describe(
            'A description of the company and what they do/offer.',
          ),
          'homepage_url?': type('string').describe("The URL of the company's website homepage."),
          'list_date?': type('string').describe(
            "The date the security currently trading under this ticker was first publicly listed, in the format YYYY-MM-DD.\nIf a corporate action replaces the security behind the ticker, such as American Depositary Shares being exchanged for ordinary shares under the same symbol, this is the new security's listing date.\nA move to a different exchange does not change it.\nUse the date parameter to get the value as of an earlier date.",
          ),
          locale: type("'us' | 'global'").describe('The locale of the asset.'),
          market: type("'stocks' | 'crypto' | 'fx' | 'otc' | 'indices'").describe(
            'The market type of the asset.',
          ),
          'market_cap?': type('number').describe(
            'The most recent close price of the ticker multiplied by weighted outstanding shares.',
          ),
          name: type('string').describe(
            'The name of the asset. For stocks/equities this will be the companies registered name. For crypto/fx this will be the name of the currency or coin pair.',
          ),
          'phone_number?': type('string').describe(
            'The phone number for the company behind this ticker.',
          ),
          'primary_exchange?': type('string').describe(
            'The ISO code of the primary listing exchange for this asset.',
          ),
          'round_lot?': type('number').describe('Round lot size of this security.'),
          'share_class_figi?': type('string').describe(
            'The share Class OpenFIGI number for this ticker. Find more information [here](https://www.openfigi.com/about/figi)',
          ),
          'share_class_shares_outstanding?': type('number').describe(
            'The recorded number of outstanding shares for this particular share class.',
          ),
          'sic_code?': type('string').describe(
            'The standard industrial classification code for this ticker.  For a list of SIC Codes, see the SEC\'s <a rel="nofollow" target="_blank" href="https://www.sec.gov/info/edgar/siccodes.htm">SIC Code List</a>.',
          ),
          'sic_description?': type('string').describe("A description of this ticker's SIC code."),
          ticker: type('string').describe('The exchange symbol that this item is traded under.'),
          'ticker_root?': type('string').describe(
            'The root of a specified ticker. For example, the root of BRK.A is BRK.',
          ),
          'ticker_suffix?': type('string').describe(
            'The suffix of a specified ticker. For example, the suffix of BRK.A is A.',
          ),
          'total_employees?': type('number').describe(
            'The approximate number of employees for the company.',
          ),
          'type?': type('string').describe(
            'The type of the asset. Find the types that we support via our [Ticker Types API](https://massive.com/docs/rest/stocks/tickers/ticker-types).',
          ),
          'weighted_shares_outstanding?': type('number').describe(
            'The shares outstanding calculated assuming all shares of other share classes are converted to this share class.',
          ),
        }).describe('Ticker with details.'),
        'status?': type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Snapshot: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'type?': "'stocks' | 'options' | 'crypto' | 'fx' | 'indices'",
        'ticker.gte?': 'string',
        'ticker.gt?': 'string',
        'ticker.lte?': 'string',
        'ticker.lt?': 'string',
        'ticker.any_of?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 250',
        'sort?': "'ticker'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'break_even_price?': type('number').describe(
              'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
            ),
            'details?': type({
              contract_type: type("'put' | 'call' | 'other'").describe(
                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
              ),
              exercise_style: type("'american' | 'european' | 'bermudan'").describe(
                'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
              ),
              expiration_date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The contract's expiration date in YYYY-MM-DD format."),
              shares_per_contract: type('number').describe(
                'The number of shares per contract for this contract.',
              ),
              strike_price: type('number').describe('The strike price of the option contract.'),
            }).describe('The details for this contract.'),
            'error?': type('string').describe('The error while looking for this ticker.'),
            'fmv?': type('number').describe(
              'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            'fmv_last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
              ),
            'greeks?': type({
              delta: type('number').describe(
                "The change in the option's price per $0.01 increment in the price of the underlying asset.",
              ),
              gamma: type('number').describe(
                'The change in delta per $0.01 change in the price of the underlying asset.',
              ),
              theta: type('number').describe("The change in the option's price per day."),
              vega: type('number').describe(
                "The change in the option's price per 1% increment in volatility.",
              ),
            }).describe(
              'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
            ),
            'implied_volatility?': type('number').describe(
              "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
            ),
            'last_minute?': type({
              close: type('number').describe('The closing value for the minute aggreate.'),
              'decimal_volume?': type('string').describe(
                'The trading volume for the minute aggregate with decimal precision. This field provides support for fractional shares, representing volume as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
              ),
              high: type('number').describe('The highest value for the minute aggregate.'),
              low: type('number').describe('The lowest value for the minute aggregate.'),
              open: type('number').describe('The open value for the minute aggregate.'),
              transactions: type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('The number of transactions that took place within the minute aggregate.'),
              volume: type('number').describe('The trading volume for the minute aggregate.'),
              vwap: type('number').describe(
                'The trading volume weighted average price for the minute aggregate.',
              ),
            }).describe('The most recent minute aggregate for this stock.'),
            'last_quote?': type({
              ask: type('number').describe('The ask price.'),
              'ask_exchange?': type('number.integer').describe(
                'The ask side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              'ask_size?': type('number').describe(
                'The ask size. This represents the number of shares, or contracts for options, sellers are offering at the given ask price.',
              ),
              bid: type('number').describe('The bid price.'),
              'bid_exchange?': type('number.integer').describe(
                'The bid side exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              'bid_size?': type('number').describe(
                'The bid size. This represents the number of shares, or contracts for options, buyers are bidding for at the given bid price.',
              ),
              last_updated: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              'midpoint?': type('number').describe('The average of the bid and ask price.'),
              timeframe: type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
            }).describe(
              'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
            ),
            'last_trade?': type({
              'conditions?': type(
                type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                  'The condition code.',
                ),
              )
                .array()
                .describe(
                  'A list of condition codes. The codes depend on the asset type; see the condition codes for [stocks](https://massive.com/docs/rest/stocks/market-operations/condition-codes), [options](https://massive.com/docs/rest/options/market-operations/condition-codes), or [crypto](https://massive.com/docs/rest/crypto/market-operations/condition-codes).',
                ),
              'decimal_size?': type('string').describe(
                'The size of a trade, including fractional shares, represented as a decimal string where the fractional part is expressed in millionths. This field is only returned for stocks snapshots.',
              ),
              'exchange?': type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              'id?': type('string').describe(
                'The Trade ID which uniquely identifies a trade. These are unique per combination of ticker, exchange, and TRF. For example: A trade for AAPL executed on NYSE and a trade for AAPL executed on NASDAQ could potentially have the same Trade ID.',
              ),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              'participant_timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
                ),
              price: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              ),
              'sip_timestamp?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                ),
              size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The size of a trade (also known as volume).',
              ),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
            }).describe(
              'The most recent quote for this contract. This is only returned if your current plan includes trades.',
            ),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'market_status?': type('string').describe(
              'The market status for the market that trades this ticker.\n\nPossible values for Stocks are overnight_trading, open, closed, early_trading, and late_trading. Note that the overnight_trading session is new as of 2026-12-07 for SIP 23/5 extended hours.\n\nPossible values for options, crypto, and forex snapshots are open, closed, early_trading, or late_trading.\n\nPossible values for indices snapshots are regular_trading, closed, early_trading, and late_trading.',
            ),
            'message?': type('string').describe('The error message while looking for this ticker.'),
            'name?': type('string').describe('The name of this contract.'),
            'open_interest?': type('number').describe(
              'The quantity of this contract held at the end of the last trading day.',
            ),
            'session?': type({
              'change?': type('number').describe(
                'The value of the price change for the asset from the previous trading day.',
              ),
              'change_percent?': type('number').describe(
                'The percent of the price change for the asset from the previous trading day.',
              ),
              'close?': type('number').describe('The closing price of the asset for the day.'),
              'decimal_volume?': type('string').describe(
                'The trading volume for the asset for the day with decimal precision. This field provides support for fractional shares, representing volume as a decimal string. This field is only returned for stocks snapshots.',
              ),
              'early_trading_change?': type('number').describe(
                "Today's early trading change amount. The difference between the price and previous close if in early trading hours, otherwise the difference between the last price during early trading and previous close. For options, this is the price of the contract's last early trading trade today (7:30 to 9:30 AM ET, with the EXHT condition) minus `previous_close`.",
              ),
              'early_trading_change_percent?': type('number').describe(
                "Today's early trading change as a percentage of `previous_close`.",
              ),
              'high?': type('number').describe('The highest price of the asset for the day.'),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  "The nanosecond timestamp of the last update to the session data. For stocks, it's set when the session resets at the start of each trading session and then advances with each trade; quotes don't update it. Returned for stocks, crypto, and forex snapshots, though it may be absent for inactive tickers.",
                ),
              'late_trading_change?': type('number').describe(
                "Today's late trading change amount. The difference between the price and today's close if in late trading hours, otherwise the difference between the last price during late trading and today's close. For options, this is the price of the contract's last late trading trade today (after the regular session and before 5:00 PM ET, with the EXHT condition) minus today's `close`.",
              ),
              'late_trading_change_percent?': type('number').describe(
                "Today's late trading change as a percentage of today's `close`.",
              ),
              'low?': type('number').describe('The lowest price of the asset for the day.'),
              'open?': type('number').describe('The open price of the asset for the day.'),
              'overnight_trading_change?': type('number').describe(
                "Today's overnight trading change amount. The difference between the last overnight trade price and `previous_close`. Only present for stocks. The overnight session runs from 9:00 PM ET on the prior calendar day to 4:00 AM ET on the trade date, starting 2026-12-07 with SIP 23/5 extended hours.",
              ),
              'overnight_trading_change_percent?': type('number').describe(
                "Today's overnight trading change as a percentage of `previous_close`.",
              ),
              'previous_close?': type('number').describe(
                "The closing price of the asset for the previous trading day. This is the correct field for the prior session's reference price, and it is retained across the daily session rollover. It is absent only for an asset with no completed prior session, such as a newly listed ticker or option contract.",
              ),
              'price?': type('number').describe(
                'The price of the most recent trade or bid price for this asset.',
              ),
              'regular_trading_change?': type('number').describe(
                "Today's change in regular trading hours. The difference between current price and the previous trading day's close, otherwise the difference between today's close and the previous day's close. For options, while `market_status` is `open` this is the price of the contract's last regular session trade today minus `previous_close`. During late trading and after the close, it is today's `close` minus `previous_close`. It is omitted during early trading.",
              ),
              'regular_trading_change_percent?': type('number').describe(
                "Today's regular trading change as a percentage of `previous_close`.",
              ),
              'volume?': type('number').describe(
                'The trading volume for the asset for the day. A value of 0 means no trades have occurred yet in the current session.',
              ),
              'vwap?': type('number').describe(
                "The volume weighted average price of the asset for the day. Only returned for stocks, crypto, and forex snapshots, and omitted when there's no day bar yet, such as for stocks before the regular market open or for tickers that haven't traded today.",
              ),
            }).describe(
              "Comprehensive trading session metrics, detailing price changes, trading volume, and key price points (open, close, high, low) for the asset within the current trading day. Includes specific changes during early, regular, and late trading periods to enable detailed performance analysis and trend tracking.\n\nValues describe the current trading session only; nothing carries over from the previous session apart from `previous_close`. For stocks snapshots, an asset that has not traded yet this session reports `volume: 0` with the price and change fields omitted rather than reported as 0.\n\nDuring early trading on stocks snapshots, `volume` and `price` track the session as it happens, but `open`, `high`, `low`, `close` and `vwap` are omitted until the regular session opens, as those report official session prices. They appear from the open and remain through late trading.\n\nFor options snapshots, the early, regular and late trading changes use these sessions: early trading from 7:30 to 9:30 AM ET, the regular session from 9:30 AM to 4:00 PM ET (4:15 PM ET for some products, such as SPY and SPX options), and late trading from the end of the regular session to 5:00 PM ET. Only trades marked with the extended hours condition (EXHT, 248) count as early or late trading. Cboe's extended trading hours program covers selected equity options, so other contracts do not get an early or late trading change. Index options, such as SPX, SPXW and XSP, get the regular trading change only. A change field is omitted when the contract has no trade in that session on the current trading day, or when the price it is measured against is missing. A change of 0 is returned as 0.",
            ),
            ticker: type('string').describe('The ticker symbol for the asset.'),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
            'type?': type("'stocks' | 'options' | 'fx' | 'crypto' | 'indices'").describe(
              'The asset class for this ticker.',
            ),
            'underlying_asset?': type({
              change_to_break_even: type('number').describe(
                'The change in price for the contract to break even.',
              ),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              'price?': type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
              ),
              ticker: type('string').describe(
                "The ticker symbol for the contract's underlying asset.",
              ),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
              'value?': type('number').describe('The value of the underlying index.'),
            }).describe(
              'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
            ),
            'value?': type('number').describe('Value of Index.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SnapshotIndices: t.procedure
    .input(
      type({
        'ticker.any_of?': 'string',
        'ticker?': 'string',
        'ticker.gte?': 'string',
        'ticker.gt?': 'string',
        'ticker.lte?': 'string',
        'ticker.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 250',
        'sort?': "'ticker'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'error?': type('string').describe('The error while looking for this ticker.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'market_status?': type('string').describe(
              'The market status for the market that trades this ticker.',
            ),
            'message?': type('string').describe('The error message while looking for this ticker.'),
            'name?': type('string').describe('Name of Index.'),
            'session?': type({
              'change?': type('number').describe(
                'The value of the change for the index from the previous trading day.',
              ),
              'change_percent?': type('number').describe(
                'The percent of the change for the index from the previous trading day.',
              ),
              'close?': type('number').describe('The closing value for the index of the day.'),
              'high?': type('number').describe('The highest value for the index of the day.'),
              'low?': type('number').describe('The lowest value for the index of the day.'),
              'open?': type('number').describe('The open value for the index of the day.'),
              'previous_close?': type('number').describe(
                'The closing value for the index of previous trading day.',
              ),
            }).describe(
              'Trading session metrics, detailing change percentages and key price points (open, close, high, low) for the asset within the current trading day.',
            ),
            ticker: type('string').describe('Ticker of asset queried.'),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
            'type?': type("'indices'").describe('The indices market.'),
            'value?': type('number').describe('Value of Index.'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SnapshotOptionsUnderlyingAsset: t.procedure
    .input(
      type({
        underlyingAsset: 'string',
        'strike_price?': 'number',
        'expiration_date?': 'string',
        'contract_type?': "'call' | 'put'",
        'strike_price.gte?': 'number',
        'strike_price.gt?': 'number',
        'strike_price.lte?': 'number',
        'strike_price.lt?': 'number',
        'expiration_date.gte?': 'string',
        'expiration_date.gt?': 'string',
        'expiration_date.lte?': 'string',
        'expiration_date.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 250',
        'sort?': "'ticker' | 'expiration_date' | 'strike_price'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            break_even_price: type('number').describe(
              'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
            ),
            day: type({
              change: type('number').describe(
                'The value of the price change for the contract from the previous trading day.',
              ),
              change_percent: type('number').describe(
                'The percent of the price change for the contract from the previous trading day.',
              ),
              close: type('number').describe('The closing price for the contract of the day.'),
              high: type('number').describe('The highest price for the contract of the day.'),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              low: type('number').describe('The lowest price for the contract of the day.'),
              open: type('number').describe('The open price for the contract of the day.'),
              previous_close: type('number').describe(
                'The closing price for the contract of previous trading day.',
              ),
              volume: type('number').describe('The trading volume for the contract of the day.'),
              vwap: type('number').describe(
                'The trading volume weighted average price for the contract of the day.',
              ),
            }).describe('The most recent daily bar for this contract.'),
            details: type({
              contract_type: type("'put' | 'call' | 'other'").describe(
                'The type of contract. Can be "put", "call", or in some rare cases, "other".',
              ),
              exercise_style: type("'american' | 'european' | 'bermudan'").describe(
                'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
              ),
              expiration_date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The contract's expiration date in YYYY-MM-DD format."),
              shares_per_contract: type('number').describe(
                'The number of shares per contract for this contract.',
              ),
              strike_price: type('number').describe('The strike price of the option contract.'),
              ticker: type('string').describe('The ticker symbol for the asset.'),
            }).describe('The details for this contract.'),
            'fmv?': type('number').describe(
              'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
            ),
            'fmv_last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
              ),
            'greeks?': type({
              delta: type('number').describe(
                "The change in the option's price per $0.01 increment in the price of the underlying asset.",
              ),
              gamma: type('number').describe(
                'The change in delta per $0.01 change in the price of the underlying asset.',
              ),
              theta: type('number').describe("The change in the option's price per day."),
              vega: type('number').describe(
                "The change in the option's price per 1% increment in volatility.",
              ),
            }).describe(
              'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
            ),
            'implied_volatility?': type('number').describe(
              "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
            ),
            last_quote: type({
              ask: type('number').describe('The ask price.'),
              'ask_exchange?': type('number').describe(
                'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              ask_size: type('number').describe('The ask size.'),
              bid: type('number').describe('The bid price.'),
              'bid_exchange?': type('number').describe(
                'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              bid_size: type('number').describe('The bid size.'),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              midpoint: type('number').describe('The average of the bid and ask price.'),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
            }).describe(
              'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
            ),
            'last_trade?': type({
              'conditions?': type(
                type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                  'The condition code.',
                ),
              )
                .array()
                .describe(
                  'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
                ),
              exchange: type('number.integer').describe(
                'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
              ),
              price: type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
              ),
              sip_timestamp: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
                ),
              size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The size of a trade (also known as volume).',
              ),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
            }).describe(
              'The most recent trade for this contract. This is only returned if your current plan includes trades.',
            ),
            open_interest: type('number').describe(
              'The quantity of this contract held at the end of the last trading day.',
            ),
            underlying_asset: type({
              change_to_break_even: type('number').describe(
                'The change in price for the contract to break even.',
              ),
              'last_updated?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('The nanosecond timestamp of when this information was updated.'),
              'price?': type('number').describe(
                'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
              ),
              ticker: type('string').describe(
                "The ticker symbol for the contract's underlying asset.",
              ),
              'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
                'The time relevance of the data.',
              ),
              'value?': type('number').describe('The value of the underlying index.'),
            }).describe(
              'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
            ),
          }).describe('Contains the requested snapshot data for the specified contract.'),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SnapshotOptionsUnderlyingAssetOptionContract: t.procedure
    .input(type({ underlyingAsset: 'string', optionContract: 'string' }))
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        'results?': type({
          break_even_price: type('number').describe(
            'The price of the underlying asset for the contract to break even. For a call, this value is (strike price + premium paid). For a put, this value is (strike price - premium paid).',
          ),
          day: type({
            change: type('number').describe(
              'The value of the price change for the contract from the previous trading day.',
            ),
            change_percent: type('number').describe(
              'The percent of the price change for the contract from the previous trading day.',
            ),
            close: type('number').describe('The closing price for the contract of the day.'),
            high: type('number').describe('The highest price for the contract of the day.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            low: type('number').describe('The lowest price for the contract of the day.'),
            open: type('number').describe('The open price for the contract of the day.'),
            previous_close: type('number').describe(
              'The closing price for the contract of previous trading day.',
            ),
            volume: type('number').describe('The trading volume for the contract of the day.'),
            vwap: type('number').describe(
              'The trading volume weighted average price for the contract of the day.',
            ),
          }).describe('The most recent daily bar for this contract.'),
          details: type({
            contract_type: type("'put' | 'call' | 'other'").describe(
              'The type of contract. Can be "put", "call", or in some rare cases, "other".',
            ),
            exercise_style: type("'american' | 'european' | 'bermudan'").describe(
              'The exercise style of this contract. See <a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Option_style">this link</a> for more details on exercise styles.',
            ),
            expiration_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The contract's expiration date in YYYY-MM-DD format."),
            shares_per_contract: type('number').describe(
              'The number of shares per contract for this contract.',
            ),
            strike_price: type('number').describe('The strike price of the option contract.'),
            ticker: type('string').describe('The ticker symbol for the asset.'),
          }).describe('The details for this contract.'),
          'fmv?': type('number').describe(
            'Fair Market Value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security.\nFor more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
          ),
          'fmv_last_updated?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'If Fair Market Value (FMV) is available, this field is the nanosecond timestamp of the last FMV calculation.',
            ),
          'greeks?': type({
            delta: type('number').describe(
              "The change in the option's price per $0.01 increment in the price of the underlying asset.",
            ),
            gamma: type('number').describe(
              'The change in delta per $0.01 change in the price of the underlying asset.',
            ),
            theta: type('number').describe("The change in the option's price per day."),
            vega: type('number').describe(
              "The change in the option's price per 1% increment in volatility.",
            ),
          }).describe(
            'The greeks for this contract.\nThere are certain circumstances where greeks will not be returned, such as options contracts that are deep in the money.\nSee this <a href="https://massive.com/blog/greeks-and-implied-volatility/#testing"\nalt="link">article</a> for more information.',
          ),
          'implied_volatility?': type('number').describe(
            "The market's forecast for the volatility of the underlying asset, based on this option's current price.",
          ),
          last_quote: type({
            ask: type('number').describe('The ask price.'),
            'ask_exchange?': type('number').describe(
              'The ask side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            ask_size: type('number').describe('The ask size.'),
            bid: type('number').describe('The bid price.'),
            'bid_exchange?': type('number').describe(
              'The bid side exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            bid_size: type('number').describe('The bid size.'),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            midpoint: type('number').describe('The average of the bid and ask price.'),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
          }).describe(
            'The most recent quote for this contract. This is only returned if your current plan includes quotes.',
          ),
          'last_trade?': type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              ),
            exchange: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            price: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The size of a trade (also known as volume).',
            ),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
          }).describe(
            'The most recent trade for this contract. This is only returned if your current plan includes trades.',
          ),
          open_interest: type('number').describe(
            'The quantity of this contract held at the end of the last trading day.',
          ),
          underlying_asset: type({
            change_to_break_even: type('number').describe(
              'The change in price for the contract to break even.',
            ),
            'last_updated?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The nanosecond timestamp of when this information was updated.'),
            'price?': type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of this trade. A trade of 100 shares with a price of $2.00 would be worth a total dollar value of $200.00.',
            ),
            ticker: type('string').describe(
              "The ticker symbol for the contract's underlying asset.",
            ),
            'timeframe?': type("'DELAYED' | 'REAL-TIME'").describe(
              'The time relevance of the data.',
            ),
            'value?': type('number').describe('The value of the underlying index.'),
          }).describe(
            'Information on the underlying stock for this options contract.  The market data returned depends on your current stocks plan.',
          ),
        }).describe('Contains the requested snapshot data for the specified contract.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3TradesCryptoTicker: t.procedure
    .input(
      type({
        cryptoTicker: 'string',
        'timestamp?': 'string',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
        'sort?': "'timestamp'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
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
              'The exchange ID. See <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'id?': type('string').describe(
              'The Trade ID which uniquely identifies a trade on the exchange that the trade happened on.',
            ),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond Exchange Unix Timestamp. This is the timestamp of when the trade was generated at the exchange.',
              ),
            price: type('number').describe(
              'The price of the trade in the base currency of the crypto pair.',
            ),
            'received_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy timestamp of when the tick was received by Massive.',
              ),
            size: type('number').describe('The size of a trade (also known as volume).'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3TradesOptionsTicker: t.procedure
    .input(
      type({
        optionsTicker: 'string',
        'timestamp?': 'string',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
        'sort?': "'timestamp'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
              ),
            'correction?': type('number.integer').describe('The trade correction indicator.'),
            exchange: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'id?': type('string').describe(
              'The trade ID. Options trades do not have a trade ID, so this field is\nreturned as an empty string.',
            ),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
              ),
            price: type('number').describe(
              'The price of the trade. This is the price per share of the underlying, so\nthe total dollar value of a trade is the price multiplied by the size and\nby the contract multiplier, which is typically 100 shares per contract.',
            ),
            'sequence_number?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which message events happened. These are increasing and unique per ticker symbol, but will not always be consecutive (e.g. 1, 2, 6, 9, 10, 11).',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number').describe('The size of a trade (also known as volume).'),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3TradesStockTicker: t.procedure
    .input(
      type({
        stockTicker: 'string',
        'timestamp?': 'string',
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
        'sort?': "'timestamp'",
      }),
    )
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page of data.',
        ),
        'request_id?': type('string').describe('A request id assigned by the server.'),
        'results?': type(
          type({
            'conditions?': type(
              type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                'The condition code.',
              ),
            )
              .array()
              .describe(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            'correction?': type('number.integer').describe('The trade correction indicator.'),
            decimal_size: type('string').describe(
              'The size of the trade including the fractional component. This is represented as a decimal string.',
            ),
            exchange: type('number.integer').describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            id: type('string').describe(
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
            ),
            'participant_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange. Omitted on OTC trades reported through the FINRA ORF (exchange 62), which carry no participant timestamp.',
              ),
            price: type('number').describe(
              'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
            ),
            sequence_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
              ),
            sip_timestamp: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
              ),
            size: type('number').describe('The size of a trade (also known as volume).'),
            'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            ),
            'trf_id?': type('number.integer').describe(
              'The ID for the Trade Reporting Facility where the trade took place.',
            ),
            'trf_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
              ),
          }),
        )
          .array()
          .describe('An array of results containing the requested data.'),
        status: type('string').describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
