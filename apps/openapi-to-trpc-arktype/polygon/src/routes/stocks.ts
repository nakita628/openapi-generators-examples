import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const stocksRouter = t.router({
  getStocksDevTradesTicker: t.procedure
    .input(
      type({
        'sip_timestamp?': 'string',
        'sip_timestamp.gt?': 'string',
        'sip_timestamp.gte?': 'string',
        'sip_timestamp.lt?': 'string',
        'sip_timestamp.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
        'sort?': 'string',
        ticker: 'string',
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
            'conditions?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
              .array()
              .describe(
                'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
              ),
            'correction?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The trade correction indicator.'),
            'exchange?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
            ),
            'id?': type('string').describe(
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
                'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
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
            size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The size of a trade (also known as volume).',
            ),
            size_fraction: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fractional size of a trade (also known as volume).'),
            'tape?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
            ),
            ticker: type('string').describe('The ticker symbol.'),
            'trf_id?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The ID for the Trade Reporting Facility where the trade took place.'),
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
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStocksFilings10KVXSections: t.procedure
    .input(
      type({
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'section?': "'business' | 'risk_factors'",
        'section.any_of?': "'business' | 'risk_factors'",
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'period_end?': 'string',
        'period_end.gt?': 'string',
        'period_end.gte?': 'string',
        'period_end.lt?': 'string',
        'period_end.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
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
            'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe('SEC URL source for the full filing.'),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Period end date that the filing relates to (formatted as YYYY-MM-DD).'),
            'section?': type('string').describe(
              "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
            ),
            'text?': type('string').describe(
              'Full raw text content of the section, including headers and formatting.',
            ),
            'ticker?': type('string').describe('Stock ticker symbol for the company.'),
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
  getStocksFilings10KVX0Sections: t.procedure
    .input(
      type({
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'section?': "'business' | 'risk_factors'",
        'section.any_of?': "'business' | 'risk_factors'",
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'period_end?': 'string',
        'period_end.gt?': 'string',
        'period_end.gte?': 'string',
        'period_end.lt?': 'string',
        'period_end.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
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
            'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe('SEC URL source for the full filing.'),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Period end date that the filing relates to (formatted as YYYY-MM-DD).'),
            'section?': type('string').describe(
              "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
            ),
            'text?': type('string').describe(
              'Full raw text content of the section, including headers and formatting.',
            ),
            'ticker?': type('string').describe('Stock ticker symbol for the company.'),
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
  getStocksFilings8KVXDisclosures: t.procedure
    .input(
      type({
        'cik?': 'string',
        'cik.any_of?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'filing_date?': 'string',
        'filing_date.any_of?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'tertiary_category?': 'string',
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0000320193-25-000010').",
            ),
            'cik?': type('string').describe(
              'SEC Central Index Key of the filer (10 digits, zero-padded).',
            ),
            'filing_date?': type('string').describe(
              'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            ),
            'filing_url?': type('string').describe(
              'Direct URL to the full submission text file for the filing on SEC EDGAR.',
            ),
            'primary_category?': type('string').describe(
              "Top-level disclosure category (e.g., 'financial_results'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            ),
            'secondary_category?': type('string').describe(
              "Mid-level disclosure category (e.g., 'earnings_announcement'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            ),
            'supporting_text?': type('string').describe(
              'A verbatim excerpt from the filing text supporting the assigned categories.',
            ),
            'tertiary_category?': type('string').describe(
              "Most specific disclosure category (e.g., 'quarterly_results'). Filtering on this column must use an exact match. See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols for the filing company. Multiple symbols may indicate different share classes; empty if no ticker is currently mapped to the filer.',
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
  getStocksFilings8KVXText: t.procedure
    .input(
      type({
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'form_type?': 'string',
        'form_type.any_of?': 'string',
        'form_type.gt?': 'string',
        'form_type.gte?': 'string',
        'form_type.lt?': 'string',
        'form_type.lte?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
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
            'accession_number?': type('string').describe(
              "SEC accession number uniquely identifying the filing (e.g., '0000004962-25-000002').",
            ),
            'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe('SEC URL source for the full filing.'),
            'form_type?': type('string').describe(
              "SEC form type (e.g., '8-K', '8-K/A' for amendments).",
            ),
            'items_text?': type('string').describe(
              'Parsed text content from the 8-K filing, including item numbers and descriptions.',
            ),
            'ticker?': type('string').describe('Stock ticker symbol for the company.'),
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
  getStocksFilingsVX13F: t.procedure
    .input(
      type({
        'filer_cik?': 'string',
        'filer_cik.any_of?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0000950123-24-011775').",
            ),
            'cusip?': type('string').describe('The CUSIP identifier for the held security.'),
            'file_number?': type('string').describe(
              'The 13F-specific file number assigned to the filer.',
            ),
            'filer_cik?': type('string').describe(
              'SEC Central Index Key (10 digits, zero-padded) of the filing entity.',
            ),
            'filer_name?': type('string').describe(
              "Name of the institutional investment manager filing the report, as reported on the filing's cover page. Null for older text-format filings (before mid-2013), which do not report it in a structured field.",
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'film_number?': type('string').describe('SEC EDGAR film number for the filing.'),
            'form_type?': type('string').describe(
              "SEC form type (e.g., '13F-HR' for holdings report, '13F-HR/A' for amended report).",
            ),
            'investment_discretion?': type('string').describe(
              'Type of investment discretion. Possible values: SOLE, SHARED, DFND (defined).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the company whose securities are held.',
            ),
            'market_value?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Market value of the holding in USD.'),
            'other_managers?': type('string[]').describe(
              'List of names of other manager(s) sharing investment discretion over the reported holdings, if applicable.',
            ),
            'period?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The quarter end date that the filing covers (formatted as YYYY-MM-DD).'),
            'put_call?': type('string').describe(
              'Indicates if the holding is a put or call option. Possible values: PUT, CALL, or empty for common stock.',
            ),
            'shares_or_principal_amount?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of shares or principal amount held.'),
            'shares_or_principal_type?': type('string').describe(
              'Type of amount reported. Possible values: SH (shares), PRN (principal amount).',
            ),
            'title_of_class?': type('string').describe(
              "Description of the class of securities held (e.g., 'COM', 'CL A').",
            ),
            'voting_authority_none?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of shares with no voting authority.'),
            'voting_authority_shared?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of shares with shared voting authority.'),
            'voting_authority_sole?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of shares with sole voting authority.'),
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
  getStocksFilingsVXForm3: t.procedure
    .input(
      type({
        'issuer_cik?': 'string',
        'issuer_cik.any_of?': 'string',
        'owner_cik?': 'string',
        'owner_cik.any_of?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'form_type?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            ),
            'aff_10b5_one?': type('boolean').describe(
              'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
            ),
            'date_of_original_submission?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date of the original filing submission for amendment filings (3/A). Null for initial filings (formatted as YYYY-MM-DD).',
            ),
            'direct_or_indirect?': type('string').describe(
              "Whether ownership is direct ('D') or indirect ('I').",
            ),
            'exercise_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
            'exercise_price?': type('number').describe(
              'Exercise or conversion price of derivative securities in USD.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
              .array()
              .describe(
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
              ),
            'form_type?': type('string').describe(
              "SEC form type ('3' for initial filing, '3/A' for amendments).",
            ),
            'is_director?': type('boolean').describe(
              'Whether the reporting owner is a director of the issuer.',
            ),
            'is_officer?': type('boolean').describe(
              'Whether the reporting owner is an officer of the issuer.',
            ),
            'is_other?': type('boolean').describe(
              'Whether the reporting owner has another relationship with the issuer.',
            ),
            'is_ten_percent_owner?': type('boolean').describe(
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
            ),
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the filing.',
            ),
            'nature_of_ownership?': type('string').describe(
              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
            ),
            'not_subject_to_section_16?': type('boolean').describe(
              'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
            ),
            'officer_title?': type('string').describe(
              'Title of the officer, if the reporting owner is an officer.',
            ),
            'owner_cik?': type('string').describe(
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            ),
            'owner_name?': type('string').describe(
              'Name of the reporting owner (individual or entity).',
            ),
            'period_of_report?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the event triggering the filing (formatted as YYYY-MM-DD).'),
            'remarks?': type('string').describe('Additional remarks included in the filing.'),
            'security_title?': type('string').describe(
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            ),
            'security_type?': type('string').describe(
              "Type of security ('non-derivative' or 'derivative').",
            ),
            'shares_owned?': type('number').describe('Number of shares beneficially owned.'),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            ),
            'underlying_security_shares?': type('number').describe(
              'Number of underlying shares for derivative holdings.',
            ),
            'underlying_security_title?': type('string').describe(
              'Title of the underlying security for derivative holdings.',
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
  getStocksFilingsVXForm4: t.procedure
    .input(
      type({
        'issuer_cik?': 'string',
        'issuer_cik.any_of?': 'string',
        'owner_cik?': 'string',
        'owner_cik.any_of?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'form_type?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'transaction_code?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            ),
            'aff_10b5_one?': type('boolean').describe(
              'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
            ),
            'date_of_original_submission?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date of the original filing submission for amendment filings (4/A). Null for standard filings (formatted as YYYY-MM-DD).',
            ),
            'deemed_execution_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
            ),
            'direct_or_indirect?': type('string').describe(
              "Whether ownership is direct ('D') or indirect ('I').",
            ),
            'equity_swap_involved?': type('boolean').describe(
              'Whether an equity swap was involved in the transaction.',
            ),
            'exercise_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
            'exercise_price?': type('number').describe(
              'Exercise or conversion price of derivative securities in USD.',
            ),
            'expiration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Expiration date for derivative securities (formatted as YYYY-MM-DD).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
              .array()
              .describe(
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
              ),
            'form_type?': type('string').describe(
              "SEC form type ('4' for standard filing, '4/A' for amendments).",
            ),
            'is_director?': type('boolean').describe(
              'Whether the reporting owner is a director of the issuer.',
            ),
            'is_officer?': type('boolean').describe(
              'Whether the reporting owner is an officer of the issuer.',
            ),
            'is_other?': type('boolean').describe(
              'Whether the reporting owner has another relationship with the issuer.',
            ),
            'is_ten_percent_owner?': type('boolean').describe(
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
            ),
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the filing.',
            ),
            'nature_of_ownership?': type('string').describe(
              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
            ),
            'not_subject_to_section_16?': type('boolean').describe(
              'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
            ),
            'officer_title?': type('string').describe(
              'Title of the officer, if the reporting owner is an officer.',
            ),
            'owner_cik?': type('string').describe(
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            ),
            'owner_name?': type('string').describe(
              'Name of the reporting owner (individual or entity).',
            ),
            'period_of_report?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the event triggering the filing (formatted as YYYY-MM-DD).'),
            'record_type?': type('string').describe(
              "Type of record in the filing (e.g., 'transaction', 'holding').",
            ),
            'remarks?': type('string').describe('Additional remarks included in the filing.'),
            'security_title?': type('string').describe(
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            ),
            'security_type?': type('string').describe(
              "Type of security ('non-derivative' or 'derivative').",
            ),
            'shares_owned_following_transaction?': type('number').describe(
              'Total shares beneficially owned after the transaction.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            ),
            'transaction_acquired_disposed?': type('string').describe(
              "Whether shares were acquired ('A') or disposed of ('D').",
            ),
            'transaction_code?': type('string').describe(
              "SEC transaction code indicating the type of transaction (e.g., 'P' for purchase, 'S' for sale, 'A' for grant/award, 'M' for exercise/conversion).",
            ),
            'transaction_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the transaction (formatted as YYYY-MM-DD).'),
            'transaction_price_per_share?': type('number').describe(
              'Price per share of the transaction in USD.',
            ),
            'transaction_shares?': type('number').describe(
              'Number of shares involved in the transaction.',
            ),
            'transaction_timeliness?': type('string').describe(
              "Timeliness of the filing: 'O' (on time) or 'L' (late).",
            ),
            'transaction_value?': type('number').describe(
              'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported.',
            ),
            'underlying_security_shares?': type('number').describe(
              'Number of underlying shares for derivative transactions.',
            ),
            'underlying_security_title?': type('string').describe(
              'Title of the underlying security for derivative transactions.',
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
  getStocksFilingsVXForm5: t.procedure
    .input(
      type({
        'issuer_cik?': 'string',
        'issuer_cik.any_of?': 'string',
        'owner_cik?': 'string',
        'owner_cik.any_of?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'form_type?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'transaction_code?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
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
            'accession_number?': type('string').describe(
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
            ),
            'aff_10b5_one?': type('boolean').describe(
              'Whether the filing indicates a transaction made pursuant to a Rule 10b5-1 trading plan. Filing-level; null on filings before the checkbox was introduced (2023).',
            ),
            'date_of_original_submission?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date of the original filing submission for amendment filings (5/A). Null for standard filings (formatted as YYYY-MM-DD).',
            ),
            'deemed_execution_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
            ),
            'direct_or_indirect?': type('string').describe(
              "Whether ownership is direct ('D') or indirect ('I').",
            ),
            'equity_swap_involved?': type('boolean').describe(
              'Whether an equity swap was involved in the transaction.',
            ),
            'exercise_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date exercisable for derivative securities (formatted as YYYY-MM-DD).'),
            'exercise_price?': type('number').describe(
              'Exercise or conversion price of derivative securities in USD.',
            ),
            'expiration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Expiration date for derivative securities (formatted as YYYY-MM-DD).'),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'footnotes?': type(type({ 'description?': 'string', 'id?': 'string' }))
              .array()
              .describe(
                'List of footnotes from the filing that are relevant to this row, each with an id and description.',
              ),
            'form3_holdings_reported?': type('boolean').describe(
              'Whether the filing reports holdings that should have been reported on a Form 3. Filing-level, repeated on every row of the filing. Null if not stated.',
            ),
            'form4_transactions_reported?': type('boolean').describe(
              'Whether the filing reports transactions that should have been reported on a Form 4. Filing-level, repeated on every row of the filing. Null if not stated.',
            ),
            'form_type?': type('string').describe(
              "SEC form type ('5' for standard filing, '5/A' for amendments).",
            ),
            'is_director?': type('boolean').describe(
              'Whether the reporting owner is a director of the issuer.',
            ),
            'is_officer?': type('boolean').describe(
              'Whether the reporting owner is an officer of the issuer.',
            ),
            'is_other?': type('boolean').describe(
              'Whether the reporting owner has another relationship with the issuer.',
            ),
            'is_ten_percent_owner?': type('boolean').describe(
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
            ),
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the filing.',
            ),
            'nature_of_ownership?': type('string').describe(
              "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
            ),
            'not_subject_to_section_16?': type('boolean').describe(
              'Whether the reporting owner is no longer subject to Section 16 of the Securities Exchange Act.',
            ),
            'officer_title?': type('string').describe(
              'Title of the officer, if the reporting owner is an officer.',
            ),
            'owner_cik?': type('string').describe(
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
            ),
            'owner_name?': type('string').describe(
              'Name of the reporting owner (individual or entity).',
            ),
            'period_of_report?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('End of the fiscal year the filing covers (formatted as YYYY-MM-DD).'),
            'record_type?': type('string').describe(
              "Type of record in the filing ('transaction' or 'holding').",
            ),
            'remarks?': type('string').describe('Additional remarks included in the filing.'),
            'security_title?': type('string').describe(
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
            ),
            'security_type?': type('string').describe(
              "Type of security ('non_derivative' or 'derivative').",
            ),
            'shares_owned_following_transaction?': type('number').describe(
              'Total shares beneficially owned after the transaction, or currently held for holdings.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
            ),
            'transaction_acquired_disposed?': type('string').describe(
              "Whether shares were acquired ('A') or disposed of ('D').",
            ),
            'transaction_code?': type('string').describe(
              "SEC transaction code indicating the type of transaction (e.g., 'G' for gift, 'J' for other acquisition or disposition, 'A' for grant/award, 'S' for sale). Null for holdings.",
            ),
            'transaction_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the transaction, formatted as YYYY-MM-DD. Null for holdings.'),
            'transaction_form_type?': type('string').describe(
              "Form the transaction belongs to: '5' for a Form 5 transaction, or '4' for a Form 4 transaction reported late on this Form 5. Null for holdings.",
            ),
            'transaction_price_per_share?': type('number').describe(
              'Price per share of the transaction in USD.',
            ),
            'transaction_shares?': type('number').describe(
              'Number of shares involved in the transaction.',
            ),
            'transaction_timeliness?': type('string').describe(
              "Timeliness of the transaction: 'E' (early), 'L' (late), or 'O' (on time, or not stated). Always 'O' for holdings.",
            ),
            'transaction_value?': type('number').describe(
              'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported, and for holdings.',
            ),
            'underlying_security_shares?': type('number').describe(
              'Number of underlying shares for derivative securities.',
            ),
            'underlying_security_title?': type('string').describe(
              'Title of the underlying security for derivative securities.',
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
  getStocksFilingsVXIndex: t.procedure
    .input(
      type({
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'form_type?': 'string',
        'form_type.any_of?': 'string',
        'form_type.gt?': 'string',
        'form_type.gte?': 'string',
        'form_type.lt?': 'string',
        'form_type.lte?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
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
            'accession_number?': type('string').describe(
              "SEC accession number uniquely identifying the filing (e.g., '0000320193-24-000123').",
            ),
            'cik?': type('string').describe(
              'SEC Central Index Key (CIK) identifying the filing entity.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).'),
            'filing_url?': type('string').describe(
              'Direct URL to the filing on the SEC EDGAR website.',
            ),
            'form_type?': type('string').describe(
              "SEC form type (e.g., '10-K', '10-Q', '8-K', 'S-1', '4', etc.).",
            ),
            'issuer_name?': type('string').describe(
              'Name of the company or entity that submitted the filing.',
            ),
            'ticker?': type('string').describe(
              'Stock ticker symbol for the filing entity, if available.',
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
  getStocksFilingsVXRiskFactors: t.procedure
    .input(
      type({
        'filing_date?': 'string',
        'filing_date.any_of?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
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
            'cik?': type('string').describe('SEC Central Index Key (10 digits, zero-padded).'),
            'filing_date?': type('string').describe(
              'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
            ),
            'primary_category?': type('string').describe('Top-level risk category'),
            'secondary_category?': type('string').describe('Mid-level risk category'),
            'supporting_text?': type('string').describe(
              'Snippet of text to support the given label',
            ),
            'tertiary_category?': type('string').describe('Most specific risk classification'),
            'ticker?': type('string').describe('Stock ticker symbol for the company.'),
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
  getStocksFinancialsV1BalanceSheets: t.procedure
    .input(
      type({
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'period_end?': 'string',
        'period_end.gt?': 'string',
        'period_end.gte?': 'string',
        'period_end.lt?': 'string',
        'period_end.lte?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'fiscal_year?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeframe?': 'string',
        'timeframe.any_of?': 'string',
        'timeframe.gt?': 'string',
        'timeframe.gte?': 'string',
        'timeframe.lt?': 'string',
        'timeframe.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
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
            'accounts_payable?': type('number').describe(
              'Amounts owed to suppliers and vendors for goods and services purchased on credit.',
            ),
            'accrued_and_other_current_liabilities?': type('number').describe(
              'Current liabilities not classified elsewhere, including accrued expenses, taxes payable, and other obligations due within one year.',
            ),
            'accumulated_other_comprehensive_income?': type('number').describe(
              'Cumulative gains and losses that bypass the income statement, including foreign currency translation adjustments and unrealized gains/losses on securities.',
            ),
            'additional_paid_in_capital?': type('number').describe(
              'Amount received from shareholders in excess of the par or stated value of shares issued.',
            ),
            'cash_and_equivalents?': type('number').describe(
              'Cash on hand and short-term, highly liquid investments that are readily convertible to known amounts of cash.',
            ),
            'cik?': type('string').describe(
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company's CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            ),
            'commitments_and_contingencies?': type('number').describe(
              'Disclosed amount related to contractual commitments and potential liabilities that may arise from uncertain future events.',
            ),
            'common_stock?': type('number').describe(
              'Par or stated value of common shares outstanding representing basic ownership in the company.',
            ),
            'debt_current?': type('number').describe(
              'Short-term borrowings and the current portion of long-term debt due within one year.',
            ),
            'deferred_revenue_current?': type('number').describe(
              'Customer payments received in advance for goods or services to be delivered within one year.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            ),
            'fiscal_quarter?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
            'fiscal_year?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal year for the reporting period.'),
            'goodwill?': type('number').describe(
              'Intangible asset representing the excess of purchase price over fair value of net assets acquired in business combinations.',
            ),
            'intangible_assets_net?': type('number').describe(
              'Intangible assets other than goodwill, including patents, trademarks, and customer relationships, net of accumulated amortization.',
            ),
            'inventories?': type('number').describe(
              'Raw materials, work-in-process, and finished goods held for sale in the ordinary course of business.',
            ),
            'long_term_debt_and_capital_lease_obligations?': type('number').describe(
              'Long-term borrowings and capital lease obligations with maturities greater than one year.',
            ),
            'noncontrolling_interest?': type('number').describe(
              "Equity in consolidated subsidiaries not owned by the parent company, representing minority shareholders' ownership.",
            ),
            'other_assets?': type('number').describe(
              'Non-current assets not classified elsewhere, including long-term investments, deferred tax assets, and other long-term assets.',
            ),
            'other_current_assets?': type('number').describe(
              'Current assets not classified elsewhere, including prepaid expenses, taxes receivable, and other assets expected to be converted to cash within one year.',
            ),
            'other_equity?': type('number').describe(
              "Equity components not classified elsewhere in shareholders' equity.",
            ),
            'other_noncurrent_liabilities?': type('number').describe(
              'Non-current liabilities not classified elsewhere, including deferred tax liabilities, pension obligations, and other long-term liabilities.',
            ),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'The last date of the reporting period, representing the specific point in time when the balance sheet snapshot was taken.',
            ),
            'preferred_stock?': type('number').describe(
              'Par or stated value of preferred shares outstanding with preferential rights over common stock.',
            ),
            'property_plant_equipment_net?': type('number').describe(
              'Tangible fixed assets used in operations, reported net of accumulated depreciation.',
            ),
            'receivables?': type('number').describe(
              'Amounts owed to the company by customers and other parties, primarily accounts receivable, net of allowances for doubtful accounts.',
            ),
            'retained_earnings_deficit?': type('number').describe(
              'Cumulative net income earned by the company less dividends paid to shareholders since inception.',
            ),
            'short_term_investments?': type('number').describe(
              'Marketable securities and other investments with maturities of one year or less that are not classified as cash equivalents.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            ),
            timeframe: type('string').describe(
              'The reporting period type. Possible values include: quarterly, annual.',
            ),
            'total_assets?': type('number').describe(
              'Sum of all current and non-current assets representing everything the company owns or controls.',
            ),
            'total_current_assets?': type('number').describe(
              'Sum of all current assets expected to be converted to cash, sold, or consumed within one year.',
            ),
            'total_current_liabilities?': type('number').describe(
              'Sum of all liabilities expected to be settled within one year.',
            ),
            'total_equity?': type('number').describe(
              "Sum of all equity components representing shareholders' total ownership interest in the company.",
            ),
            'total_equity_attributable_to_parent?': type('number').describe(
              "Total shareholders' equity attributable to the parent company, excluding noncontrolling interests.",
            ),
            'total_liabilities?': type('number').describe(
              'Sum of all current and non-current liabilities representing everything the company owes.',
            ),
            'total_liabilities_and_equity?': type('number').describe(
              'Sum of total liabilities and total equity, which should equal total assets per the fundamental accounting equation.',
            ),
            'treasury_stock?': type('number').describe(
              "Cost of the company's own shares that have been repurchased and are held in treasury, typically reported as a negative value.",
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
  getStocksFinancialsV1CashFlowStatements: t.procedure
    .input(
      type({
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'period_end?': 'string',
        'period_end.gt?': 'string',
        'period_end.gte?': 'string',
        'period_end.lt?': 'string',
        'period_end.lte?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'fiscal_year?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeframe?': 'string',
        'timeframe.any_of?': 'string',
        'timeframe.gt?': 'string',
        'timeframe.gte?': 'string',
        'timeframe.lt?': 'string',
        'timeframe.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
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
            'cash_from_operating_activities_continuing_operations?': type('number').describe(
              'Cash generated from continuing business operations before discontinued operations.',
            ),
            'change_in_cash_and_equivalents?': type('number').describe(
              'Net change in cash and cash equivalents during the period, representing the sum of operating, investing, and financing cash flows plus currency effects.',
            ),
            'change_in_other_operating_assets_and_liabilities_net?': type('number').describe(
              'Net change in working capital components including accounts receivable, inventory, accounts payable, and other operating items.',
            ),
            'cik?': type('string').describe(
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            ),
            'depreciation_depletion_and_amortization?': type('number').describe(
              'Non-cash charges for the reduction in value of tangible and intangible assets over time.',
            ),
            'dividends?': type('number').describe(
              'Cash payments to shareholders in the form of dividends, typically reported as negative values.',
            ),
            'effect_of_currency_exchange_rate?': type('number').describe(
              'Impact of foreign exchange rate changes on cash and cash equivalents denominated in foreign currencies.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            ),
            'fiscal_quarter?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
            'fiscal_year?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal year for the reporting period.'),
            'income_loss_from_discontinued_operations?': type('number').describe(
              'After-tax income or loss from business operations that have been discontinued.',
            ),
            'long_term_debt_issuances_repayments?': type('number').describe(
              'Net cash flows from issuing or repaying long-term debt obligations.',
            ),
            'net_cash_from_financing_activities?': type('number').describe(
              'Total cash generated or used by financing activities, including debt issuance, debt repayment, dividends, and share transactions.',
            ),
            'net_cash_from_financing_activities_continuing_operations?': type('number').describe(
              'Cash flows from financing activities of continuing operations before discontinued operations.',
            ),
            'net_cash_from_financing_activities_discontinued_operations?': type('number').describe(
              'Cash flows from financing activities of discontinued business segments.',
            ),
            'net_cash_from_investing_activities?': type('number').describe(
              'Total cash generated or used by investing activities, including capital expenditures, acquisitions, and asset sales.',
            ),
            'net_cash_from_investing_activities_continuing_operations?': type('number').describe(
              'Cash flows from investing activities of continuing operations before discontinued operations.',
            ),
            'net_cash_from_investing_activities_discontinued_operations?': type('number').describe(
              'Cash flows from investing activities of discontinued business segments.',
            ),
            'net_cash_from_operating_activities?': type('number').describe(
              'Total cash generated or used by operating activities, representing cash flow from core business operations.',
            ),
            'net_cash_from_operating_activities_discontinued_operations?': type('number').describe(
              'Cash flows from operating activities of discontinued business segments.',
            ),
            'net_income?': type('number').describe(
              'Net income used as the starting point for operating cash flow calculations.',
            ),
            'noncontrolling_interests?': type('number').describe(
              'Cash flows related to minority shareholders in consolidated subsidiaries.',
            ),
            'other_cash_adjustments?': type('number').describe(
              'Other miscellaneous adjustments to cash flows not classified elsewhere.',
            ),
            'other_financing_activities?': type('number').describe(
              'Cash flows from financing activities not classified elsewhere, including share repurchases and other equity transactions.',
            ),
            'other_investing_activities?': type('number').describe(
              'Cash flows from investing activities not classified elsewhere, including acquisitions, divestitures, and investments.',
            ),
            'other_operating_activities?': type('number').describe(
              'Other adjustments to reconcile net income to operating cash flow not classified elsewhere.',
            ),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The last date of the reporting period (formatted as YYYY-MM-DD).'),
            'purchase_of_property_plant_and_equipment?': type('number').describe(
              'Cash outflows for capital expenditures on fixed assets, typically reported as negative values.',
            ),
            'sale_of_property_plant_and_equipment?': type('number').describe(
              'Cash inflows from disposing of fixed assets, typically reported as positive values.',
            ),
            'short_term_debt_issuances_repayments?': type('number').describe(
              'Net cash flows from issuing or repaying short-term debt obligations.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            ),
            'timeframe?': type('string').describe(
              'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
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
  getStocksFinancialsV1IncomeStatements: t.procedure
    .input(
      type({
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'period_end?': 'string',
        'period_end.gt?': 'string',
        'period_end.gte?': 'string',
        'period_end.lt?': 'string',
        'period_end.lte?': 'string',
        'filing_date?': 'string',
        'filing_date.gt?': 'string',
        'filing_date.gte?': 'string',
        'filing_date.lt?': 'string',
        'filing_date.lte?': 'string',
        'fiscal_year?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_quarter.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timeframe?': 'string',
        'timeframe.any_of?': 'string',
        'timeframe.gt?': 'string',
        'timeframe.gte?': 'string',
        'timeframe.lt?': 'string',
        'timeframe.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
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
            'basic_earnings_per_share?': type('number').describe(
              'Earnings per share calculated using the weighted average number of basic shares outstanding. For TTM records, recalculated as TTM net income divided by average basic shares outstanding over the four quarters.',
            ),
            'basic_shares_outstanding?': type('number').describe(
              'Weighted average number of common shares outstanding during the period, used in basic EPS calculation. For TTM records, represents the average over the four most recent quarters.',
            ),
            'cik?': type('string').describe(
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
            ),
            'consolidated_net_income_loss?': type('number').describe(
              'Total net income or loss for the consolidated entity including all subsidiaries.',
            ),
            'cost_of_revenue?': type('number').describe(
              'Direct costs attributable to the production of goods or services sold, also known as cost of goods sold (COGS).',
            ),
            'depreciation_depletion_amortization?': type('number').describe(
              'Non-cash expenses representing the allocation of asset costs over their useful lives.',
            ),
            'diluted_earnings_per_share?': type('number').describe(
              'Earnings per share calculated using diluted shares outstanding, including the effect of potentially dilutive securities. For TTM records, recalculated as TTM net income divided by average diluted shares outstanding over the four quarters.',
            ),
            'diluted_shares_outstanding?': type('number').describe(
              'Weighted average number of shares outstanding including the dilutive effect of stock options, warrants, and convertible securities. For TTM records, represents the average over the four most recent quarters.',
            ),
            'discontinued_operations?': type('number').describe(
              'After-tax results from business segments that have been or will be disposed of.',
            ),
            'ebitda?': type('number').describe(
              'Earnings before interest, taxes, depreciation, and amortization, a measure of operating performance.',
            ),
            'equity_in_affiliates?': type('number').describe(
              "The company's share of income or losses from equity method investments in affiliated companies.",
            ),
            'extraordinary_items?': type('number').describe(
              'Unusual and infrequent gains or losses that are both unusual in nature and infrequent in occurrence.',
            ),
            'filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
            ),
            'fiscal_quarter?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal quarter number (1, 2, 3, or 4) for the reporting period.'),
            'fiscal_year?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal year for the reporting period.'),
            'gross_profit?': type('number').describe(
              'Revenue minus cost of revenue, representing profit before operating expenses.',
            ),
            'income_before_income_taxes?': type('number').describe(
              'Pre-tax income calculated as operating income plus total other income/expense.',
            ),
            'income_taxes?': type('number').describe(
              'Income tax expense or benefit for the period.',
            ),
            'interest_expense?': type('number').describe(
              'Cost of borrowed funds, including interest on debt and other financing obligations.',
            ),
            'interest_income?': type('number').describe(
              'Income earned from interest-bearing investments and cash equivalents.',
            ),
            'net_income_loss_attributable_common_shareholders?': type('number').describe(
              'Net income or loss available to common shareholders after preferred dividends and noncontrolling interests.',
            ),
            'noncontrolling_interest?': type('number').describe(
              'The portion of net income attributable to minority shareholders in consolidated subsidiaries.',
            ),
            'operating_income?': type('number').describe(
              'Income from operations calculated as gross profit minus total operating expenses, excluding non-operating items.',
            ),
            'other_income_expense?': type('number').describe(
              "Non-operating income and expenses not related to the company's core business operations.",
            ),
            'other_operating_expenses?': type('number').describe(
              'Operating expenses not classified in the main expense categories.',
            ),
            'period_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The last date of the reporting period (formatted as YYYY-MM-DD).'),
            'preferred_stock_dividends_declared?': type('number').describe(
              'Dividends declared on preferred stock during the period.',
            ),
            'research_development?': type('number').describe(
              'Expenses incurred for research and development activities to create new products or improve existing ones.',
            ),
            'revenue?': type('number').describe(
              "Total revenue or net sales for the period, representing the company's gross income from operations.",
            ),
            'selling_general_administrative?': type('number').describe(
              'Expenses related to selling products and general administrative costs not directly tied to production.',
            ),
            'tickers?': type('string[]').describe(
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
            ),
            'timeframe?': type('string').describe(
              'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
            ),
            'total_operating_expenses?': type('number').describe(
              'Sum of all operating expenses including cost of revenue, SG&A, R&D, depreciation, and other operating expenses.',
            ),
            'total_other_income_expense?': type('number').describe(
              'Net total of all non-operating income and expenses including interest income, interest expense, and other items.',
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
  getStocksFinancialsV1Ratios: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'cik?': 'string',
        'cik.any_of?': 'string',
        'cik.gt?': 'string',
        'cik.gte?': 'string',
        'cik.lt?': 'string',
        'cik.lte?': 'string',
        'price?': 'number',
        'price.gt?': 'number',
        'price.gte?': 'number',
        'price.lt?': 'number',
        'price.lte?': 'number',
        'average_volume?': 'number',
        'average_volume.gt?': 'number',
        'average_volume.gte?': 'number',
        'average_volume.lt?': 'number',
        'average_volume.lte?': 'number',
        'market_cap?': 'number',
        'market_cap.gt?': 'number',
        'market_cap.gte?': 'number',
        'market_cap.lt?': 'number',
        'market_cap.lte?': 'number',
        'earnings_per_share?': 'number',
        'earnings_per_share.gt?': 'number',
        'earnings_per_share.gte?': 'number',
        'earnings_per_share.lt?': 'number',
        'earnings_per_share.lte?': 'number',
        'price_to_earnings?': 'number',
        'price_to_earnings.gt?': 'number',
        'price_to_earnings.gte?': 'number',
        'price_to_earnings.lt?': 'number',
        'price_to_earnings.lte?': 'number',
        'price_to_book?': 'number',
        'price_to_book.gt?': 'number',
        'price_to_book.gte?': 'number',
        'price_to_book.lt?': 'number',
        'price_to_book.lte?': 'number',
        'price_to_sales?': 'number',
        'price_to_sales.gt?': 'number',
        'price_to_sales.gte?': 'number',
        'price_to_sales.lt?': 'number',
        'price_to_sales.lte?': 'number',
        'price_to_cash_flow?': 'number',
        'price_to_cash_flow.gt?': 'number',
        'price_to_cash_flow.gte?': 'number',
        'price_to_cash_flow.lt?': 'number',
        'price_to_cash_flow.lte?': 'number',
        'price_to_free_cash_flow?': 'number',
        'price_to_free_cash_flow.gt?': 'number',
        'price_to_free_cash_flow.gte?': 'number',
        'price_to_free_cash_flow.lt?': 'number',
        'price_to_free_cash_flow.lte?': 'number',
        'dividend_yield?': 'number',
        'dividend_yield.gt?': 'number',
        'dividend_yield.gte?': 'number',
        'dividend_yield.lt?': 'number',
        'dividend_yield.lte?': 'number',
        'return_on_assets?': 'number',
        'return_on_assets.gt?': 'number',
        'return_on_assets.gte?': 'number',
        'return_on_assets.lt?': 'number',
        'return_on_assets.lte?': 'number',
        'return_on_equity?': 'number',
        'return_on_equity.gt?': 'number',
        'return_on_equity.gte?': 'number',
        'return_on_equity.lt?': 'number',
        'return_on_equity.lte?': 'number',
        'debt_to_equity?': 'number',
        'debt_to_equity.gt?': 'number',
        'debt_to_equity.gte?': 'number',
        'debt_to_equity.lt?': 'number',
        'debt_to_equity.lte?': 'number',
        'current?': 'number',
        'current.gt?': 'number',
        'current.gte?': 'number',
        'current.lt?': 'number',
        'current.lte?': 'number',
        'quick?': 'number',
        'quick.gt?': 'number',
        'quick.gte?': 'number',
        'quick.lt?': 'number',
        'quick.lte?': 'number',
        'cash?': 'number',
        'cash.gt?': 'number',
        'cash.gte?': 'number',
        'cash.lt?': 'number',
        'cash.lte?': 'number',
        'ev_to_sales?': 'number',
        'ev_to_sales.gt?': 'number',
        'ev_to_sales.gte?': 'number',
        'ev_to_sales.lt?': 'number',
        'ev_to_sales.lte?': 'number',
        'ev_to_ebitda?': 'number',
        'ev_to_ebitda.gt?': 'number',
        'ev_to_ebitda.gte?': 'number',
        'ev_to_ebitda.lt?': 'number',
        'ev_to_ebitda.lte?': 'number',
        'enterprise_value?': 'number',
        'enterprise_value.gt?': 'number',
        'enterprise_value.gte?': 'number',
        'enterprise_value.lt?': 'number',
        'enterprise_value.lte?': 'number',
        'free_cash_flow?': 'number',
        'free_cash_flow.gt?': 'number',
        'free_cash_flow.gte?': 'number',
        'free_cash_flow.lt?': 'number',
        'free_cash_flow.lte?': 'number',
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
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
            'average_volume?': type('number').describe(
              'Average trading volume over the last 30 trading days, providing context for liquidity.',
            ),
            'cash?': type('number').describe(
              'Cash ratio, calculated as cash and cash equivalents divided by current liabilities, measuring the most liquid form of liquidity coverage.',
            ),
            'cik?': type('string').describe(
              'Central Index Key (CIK) number assigned by the SEC to identify the company.',
            ),
            'current?': type('number').describe(
              'Current ratio, calculated as total current assets divided by total current liabilities, measuring short-term liquidity.',
            ),
            date: type('string').describe(
              'Date for which the ratios are calculated, representing the trading date with available price data.',
            ),
            'debt_to_equity?': type('number').describe(
              "Debt-to-equity ratio, calculated as total debt (current debt plus long-term debt) divided by total shareholders' equity, measuring financial leverage.",
            ),
            'dividend_yield?': type('number').describe(
              'Dividend yield, calculated as annual dividends per share divided by stock price, measuring the income return on investment.',
            ),
            'earnings_per_share?': type('number').describe(
              'Earnings per share, calculated as trailing twelve months (TTM) net income available to common shareholders divided by point-in-time shares outstanding as of the price date, assuming all shares of other share classes are converted to this share class. This is not weighted average basic or diluted shares outstanding, so this value will not match the reported basic or diluted EPS on the income statements endpoint.',
            ),
            'enterprise_value?': type('number').describe(
              'Enterprise value, calculated as market capitalization plus total debt minus cash and cash equivalents, representing total company value.',
            ),
            'ev_to_ebitda?': type('number').describe(
              'Enterprise value to EBITDA ratio, calculated as enterprise value divided by EBITDA, measuring company valuation relative to earnings before interest, taxes, depreciation, and amortization.',
            ),
            'ev_to_sales?': type('number').describe(
              'Enterprise value to sales ratio, calculated as enterprise value divided by revenue, measuring company valuation relative to sales.',
            ),
            'free_cash_flow?': type('number').describe(
              'Free cash flow, calculated as operating cash flow minus capital expenditures (purchase of property, plant, and equipment).',
            ),
            'market_cap?': type('number').describe(
              'Market capitalization, calculated as stock price multiplied by total shares outstanding.',
            ),
            price: type('number').describe(
              'Stock price used in ratio calculations, typically the closing price for the given date.',
            ),
            'price_to_book?': type('number').describe(
              'Price-to-book ratio, calculated as stock price divided by book value per share, comparing market value to book value.',
            ),
            'price_to_cash_flow?': type('number').describe(
              'Price-to-cash-flow ratio, calculated as stock price divided by operating cash flow per share. Only calculated when operating cash flow per share is positive.',
            ),
            'price_to_earnings?': type('number').describe(
              'Price-to-earnings ratio, calculated as stock price divided by earnings per share. Only calculated when earnings per share is positive.',
            ),
            'price_to_free_cash_flow?': type('number').describe(
              'Price-to-free-cash-flow ratio, calculated as stock price divided by free cash flow per share. Only calculated when free cash flow per share is positive.',
            ),
            'price_to_sales?': type('number').describe(
              'Price-to-sales ratio, calculated as stock price divided by revenue per share, measuring valuation relative to sales.',
            ),
            'quick?': type('number').describe(
              'Quick ratio (acid-test ratio), calculated as (current assets minus inventories) divided by current liabilities, measuring immediate liquidity.',
            ),
            'return_on_assets?': type('number').describe(
              'Return on assets ratio, calculated as net income divided by total assets, measuring how efficiently a company uses its assets to generate profit.',
            ),
            'return_on_equity?': type('number').describe(
              "Return on equity ratio, calculated as net income divided by total shareholders' equity, measuring profitability relative to shareholders' equity.",
            ),
            ticker: type('string').describe('Stock ticker symbol for the company.'),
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
  getStocksInsidersVXActivity: t.procedure
    .input(
      type({
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'issuer_cik?': 'string',
        'issuer_cik.any_of?': 'string',
        'transaction_date?': 'string',
        'transaction_date.gt?': 'string',
        'transaction_date.gte?': 'string',
        'transaction_date.lt?': 'string',
        'transaction_date.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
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
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the filings.',
            ),
            'last_filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Filing date of the latest filing that reported one of these transactions (formatted as YYYY-MM-DD). Transactions are usually filed within two business days.',
            ),
            net_shares: type('number').describe('Shares purchased minus shares sold.'),
            net_value: type('number').describe('Value purchased minus value sold in USD.'),
            planned_purchase_value: type('number').describe(
              'Value of shares purchased under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
            ),
            planned_sale_value: type('number').describe(
              'Value of shares sold under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
            ),
            purchase_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of open-market purchase transactions.'),
            purchase_shares: type('number').describe('Shares purchased.'),
            purchase_value: type('number').describe('Value of shares purchased in USD.'),
            purchaser_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of distinct insiders who purchased.'),
            sale_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of open-market sale transactions.'),
            sale_shares: type('number').describe('Shares sold.'),
            sale_value: type('number').describe('Value of shares sold in USD.'),
            seller_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of distinct insiders who sold.'),
            'tickers?': type('string[]').describe(
              'Ticker symbols of the issuer as of the transaction date. Multiple symbols may indicate different share classes; the totals cover the issuer, not each ticker.',
            ),
            'transaction_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the transactions (formatted as YYYY-MM-DD).'),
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
  getStocksInsidersVXHoldings: t.procedure
    .input(
      type({
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
        'issuer_cik?': 'string',
        'issuer_cik.any_of?': 'string',
        'owner_cik?': 'string',
        'owner_cik.any_of?': 'string',
        'last_filing_date?': 'string',
        'last_filing_date.gt?': 'string',
        'last_filing_date.gte?': 'string',
        'last_filing_date.lt?': 'string',
        'last_filing_date.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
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
            filing_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Number of Form 3, 4, and 5 filings by the owner for this issuer.'),
            'first_filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "Date of the owner's first Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD). Filings begin in 2003.",
            ),
            'issuer_cik?': type('string').describe(
              'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
            ),
            'issuer_name?': type('string').describe(
              'Name of the issuer company as reported in the most recent filing.',
            ),
            'last_filing_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              "Date of the owner's most recent Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD).",
            ),
            'officer_title?': type('string').describe(
              'Title of the officer in the most recent filing, if the reporting owner is an officer.',
            ),
            'oldest_position_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Earliest as_of_date among the summed positions (formatted as YYYY-MM-DD). A date far behind last_filing_date means at least one position has not been restated recently and may be stale.',
            ),
            'owner_cik?': type('string').describe(
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded). Stable across issuers and years; use it to follow a person through the Form 3, 4, and 5 endpoints.',
            ),
            'owner_name?': type('string').describe(
              'Name of the reporting owner (individual or entity) as reported in the most recent filing.',
            ),
            'ownership_pct?': type('number').describe(
              "shares_owned as a percentage of the issuer's shares outstanding (largest share class) as of last_filing_date. Absent when shares outstanding is not available for the issuer.",
            ),
            'position_count?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Number of positions summed into shares_owned: one for direct holdings plus one per indirect vehicle.',
              ),
            'roles?': type('string[]').describe(
              'Relationships of the reporting owner to the issuer in the most recent filing. Possible values: director, officer, ten_percent_owner, other.',
            ),
            'shares_owned?': type('number').describe(
              "Shares of the issuer's non-derivative securities the owner holds: the sum of the latest reported balance of each position (direct, and each indirect vehicle) across their Form 3, 4, and 5 filings. As filed, not adjusted for splits. Unexercised options and other derivative securities are not included. Absent when the owner has never reported a share balance.",
            ),
            'shares_owned_direct?': type('number').describe(
              "Shares held directly, in the owner's own name.",
            ),
            'shares_owned_indirect?': type('number').describe(
              'Shares held indirectly through trusts, LLCs, family members, and other vehicles.',
            ),
            'tickers?': type('string[]').describe(
              "Ticker symbols of the issuer as of the owner's most recent filing. Multiple symbols may indicate different share classes.",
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
  getStocksTaxonomiesVXDisclosures: t.procedure
    .input(
      type({
        'taxonomy?': 'string',
        'taxonomy.any_of?': 'string',
        'taxonomy.gt?': 'string',
        'taxonomy.gte?': 'string',
        'taxonomy.lt?': 'string',
        'taxonomy.lte?': 'string',
        'primary_category?': 'string',
        'primary_category.any_of?': 'string',
        'primary_category.gt?': 'string',
        'primary_category.gte?': 'string',
        'primary_category.lt?': 'string',
        'primary_category.lte?': 'string',
        'secondary_category?': 'string',
        'secondary_category.any_of?': 'string',
        'secondary_category.gt?': 'string',
        'secondary_category.gte?': 'string',
        'secondary_category.lt?': 'string',
        'secondary_category.lte?': 'string',
        'tertiary_category?': 'string',
        'tertiary_category.any_of?': 'string',
        'tertiary_category.gt?': 'string',
        'tertiary_category.gte?': 'string',
        'tertiary_category.lt?': 'string',
        'tertiary_category.lte?': 'string',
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
            'description?': type('string').describe(
              'Detailed explanation of what the disclosure category covers, including typical examples.',
            ),
            'primary_category?': type('string').describe('Top-level disclosure category.'),
            'secondary_category?': type('string').describe('Mid-level disclosure category.'),
            taxonomy: type('string').describe(
              "Taxonomy version that defines this classification (e.g., '1.0').",
            ),
            'tertiary_category?': type('string').describe('Most specific disclosure category.'),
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
  getStocksTaxonomiesVXRiskFactors: t.procedure
    .input(
      type({
        'taxonomy?': 'number',
        'taxonomy.gt?': 'number',
        'taxonomy.gte?': 'number',
        'taxonomy.lt?': 'number',
        'taxonomy.lte?': 'number',
        'primary_category?': 'string',
        'primary_category.any_of?': 'string',
        'primary_category.gt?': 'string',
        'primary_category.gte?': 'string',
        'primary_category.lt?': 'string',
        'primary_category.lte?': 'string',
        'secondary_category?': 'string',
        'secondary_category.any_of?': 'string',
        'secondary_category.gt?': 'string',
        'secondary_category.gte?': 'string',
        'secondary_category.lt?': 'string',
        'secondary_category.lte?': 'string',
        'tertiary_category?': 'string',
        'tertiary_category.any_of?': 'string',
        'tertiary_category.gt?': 'string',
        'tertiary_category.gte?': 'string',
        'tertiary_category.lt?': 'string',
        'tertiary_category.lte?': 'string',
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
            'description?': type('string').describe(
              'Detailed explanation of what this risk category encompasses, including specific examples and potential impacts',
            ),
            'primary_category?': type('string').describe('Top-level risk category'),
            'secondary_category?': type('string').describe('Mid-level risk category'),
            taxonomy: type('number').describe(
              "Version identifier (e.g., '1.0', '1.1') for the taxonomy",
            ),
            'tertiary_category?': type('string').describe('Most specific risk classification'),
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
  getStocksV1Dividends: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'ex_dividend_date?': 'string',
        'ex_dividend_date.gt?': 'string',
        'ex_dividend_date.gte?': 'string',
        'ex_dividend_date.lt?': 'string',
        'ex_dividend_date.lte?': 'string',
        'frequency?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'frequency.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'frequency.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'frequency.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'frequency.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'distribution_type?': "'recurring' | 'special' | 'supplemental' | 'irregular' | 'unknown'",
        'distribution_type.any_of?':
          "'recurring' | 'special' | 'supplemental' | 'irregular' | 'unknown'",
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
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
            'cash_amount?': type('number').describe(
              'Original dividend amount per share in the specified currency',
            ),
            'currency?': type('string').describe(
              'Currency code for the dividend payment (e.g., USD, CAD)',
            ),
            'declaration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the company officially announced the dividend'),
            distribution_type: type('string').describe(
              "Classification describing the nature of this dividend's recurrence pattern: recurring (paid on a regular schedule), special (one-time or commemorative), supplemental (extra beyond the regular schedule), irregular (unpredictable or non-recurring), unknown (cannot be classified from available data)",
            ),
            'ex_dividend_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the stock begins trading without the dividend value'),
            'frequency?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "How many times per year this dividend is expected to occur. A value of 0 means the distribution is non-recurring or irregular (e.g., special, supplemental, or a one-off dividend). Other possible values include 1 (annual), 2 (semi-annual), 3 (trimester), 4 (quarterly), 12 (monthly), 24 (bi-monthly), 52 (weekly), 104 (bi-weekly), and 365 (daily) depending on the issuer's declared or inferred payout cadence.",
              ),
            'historical_adjustment_factor?': type('number').describe(
              "Cumulative adjustment factor used to offset dividend effects on historical prices. To adjust a historical price for dividends: for a price on date D, find the first dividend whose `ex_dividend_date` is after date D and multiply the price by that dividend's `historical_adjustment_factor`.",
            ),
            'id?': type('string').describe('Unique identifier for each dividend record'),
            'pay_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date when the dividend payment is distributed to shareholders'),
            'record_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date when shareholders must be on record to be eligible for the dividend payment',
            ),
            'split_adjusted_cash_amount?': type('number').describe(
              'Dividend amount adjusted for stock splits that occurred after the dividend was paid, expressed on a current share basis',
            ),
            'ticker?': type('string').describe('Stock symbol for the company issuing the dividend'),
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
  getStocksV1Exchanges: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1 & number.integer <= 1000' }))
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type(
          type({
            'acronym?': type('string').describe(
              'Short acronym or abbreviation (may be null for some venues).',
            ),
            id: type('string').describe('Numeric identifier for the trading venue or exchange.'),
            locale: type('string').describe('Geographic location code.'),
            'mic?': type('string').describe(
              'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the market (may be empty for some venues).',
            ),
            name: type('string').describe(
              'Full official name of the exchange, trading venue, or reporting facility.',
            ),
            'operating_mic?': type('string').describe(
              'Operating Market Identifier Code - identifies the specific operating entity or parent organization.',
            ),
            'participant_id?': type('string').describe(
              'Single-character participant identifier used in market data feeds and trade reporting.',
            ),
            type: type('string').describe(
              "Type of trading venue: 'exchange' for stock exchanges, 'TRF' for Trade Reporting Facilities, 'SIP' for Securities Information Processors, 'ORF' for OTC Reporting Facility.",
            ),
            'url?': type('string').describe(
              'Official website URL of the organization operating the venue.',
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
  getStocksV1ShortInterest: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'days_to_cover?': 'number',
        'days_to_cover.any_of?': 'string',
        'days_to_cover.gt?': 'number',
        'days_to_cover.gte?': 'number',
        'days_to_cover.lt?': 'number',
        'days_to_cover.lte?': 'number',
        'settlement_date?': 'string',
        'settlement_date.any_of?': 'string',
        'settlement_date.gt?': 'string',
        'settlement_date.gte?': 'string',
        'settlement_date.lt?': 'string',
        'settlement_date.lte?': 'string',
        'avg_daily_volume?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'avg_daily_volume.any_of?': 'string',
        'avg_daily_volume.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'avg_daily_volume.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'avg_daily_volume.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'avg_daily_volume.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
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
            avg_daily_volume: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The average daily trading volume for the stock over a specified period, typically used to contextualize short interest.',
              ),
            days_to_cover: type('number').describe(
              'Calculated as short_interest divided by avg_daily_volume, representing the estimated number of days it would take to cover all short positions based on average trading volume.',
            ),
            settlement_date: type('string').describe(
              'The date (formatted as YYYY-MM-DD) on which the short interest data is considered settled, typically based on exchange reporting schedules.',
            ),
            'short_interest?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total number of shares that have been sold short but have not yet been covered or closed out.',
              ),
            'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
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
  getStocksV1ShortVolume: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'short_volume_ratio?': 'number',
        'short_volume_ratio.any_of?': 'string',
        'short_volume_ratio.gt?': 'number',
        'short_volume_ratio.gte?': 'number',
        'short_volume_ratio.lt?': 'number',
        'short_volume_ratio.lte?': 'number',
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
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
            'adf_short_volume?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Short volume reported via the Alternative Display Facility (ADF), excluding exempt volume.',
              ),
            'adf_short_volume_exempt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume reported via ADF that was marked as exempt.'),
            date: type('string').describe(
              'The date of trade activity reported in the format YYYY-MM-DD',
            ),
            'exempt_volume?': type('number').describe(
              'Portion of short volume that was marked as exempt from regulation SHO.',
            ),
            'nasdaq_carteret_short_volume?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "Short volume reported from Nasdaq's Carteret facility, excluding exempt volume.",
              ),
            'nasdaq_carteret_short_volume_exempt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume from Nasdaq Carteret that was marked as exempt.'),
            'nasdaq_chicago_short_volume?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "Short volume reported from Nasdaq's Chicago facility, excluding exempt volume.",
              ),
            'nasdaq_chicago_short_volume_exempt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume from Nasdaq Chicago that was marked as exempt.'),
            'non_exempt_volume?': type('number').describe(
              'Portion of short volume that was not exempt from regulation SHO (i.e., short_volume - exempt_volume).',
            ),
            'nyse_short_volume?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume reported from NYSE facilities, excluding exempt volume.'),
            'nyse_short_volume_exempt?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Short volume from NYSE facilities that was marked as exempt.'),
            'short_volume?': type('number').describe(
              'Total number of shares sold short across all venues for the ticker on the given date.',
            ),
            'short_volume_ratio?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The percentage of total volume that was sold short. Calculated as (short_volume / total_volume) * 100.',
              ),
            'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
            'total_volume?': type('number').describe(
              'Total reported volume across all venues for the ticker on the given date.',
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
  getStocksV1Splits: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'execution_date?': 'string',
        'execution_date.gt?': 'string',
        'execution_date.gte?': 'string',
        'execution_date.lt?': 'string',
        'execution_date.lte?': 'string',
        'adjustment_type?': "'forward_split' | 'reverse_split' | 'stock_dividend'",
        'adjustment_type.any_of?': "'forward_split' | 'reverse_split' | 'stock_dividend'",
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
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
            adjustment_type: type('string').describe(
              'Classification of the share-change event. Possible values include: forward_split (share count increases), reverse_split (share count decreases), stock_dividend (shares issued as a dividend)',
            ),
            'execution_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe(
              'Date when the stock split takes effect. The adjustment is applied overnight. On the prior trading day, the post-market session is the last session that shows pre-split prices. On the execution date, all trading is already adjusted for the split. This includes the pre-market session.',
            ),
            'historical_adjustment_factor?': type('number').describe(
              'Cumulative adjustment factor used to offset split effects on historical prices. To adjust a historical price for splits: for a price on date D, find the first split whose `execution_date` is after date D and multiply the unadjusted price by the `historical_adjustment_factor`.',
            ),
            'id?': type('string').describe('Unique identifier for each stock split event'),
            'split_from?': type('number').describe('Denominator of the split ratio (old shares)'),
            'split_to?': type('number').describe('Numerator of the split ratio (new shares)'),
            'ticker?': type('string').describe(
              'Stock symbol for the company that executed the split',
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
  getStocksVXFloat: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'free_float_percent?': 'number',
        'free_float_percent.gt?': 'number',
        'free_float_percent.gte?': 'number',
        'free_float_percent.lt?': 'number',
        'free_float_percent.lte?': 'number',
        'limit?': 'number.integer >= 1 & number.integer <= 5000',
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
            'effective_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The effective date of the free float measurement.'),
            'free_float?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                "Number of shares freely tradable in the market. Free float shares represent the portion of a company's outstanding shares that is freely tradable in the market, excluding any holdings considered strategic, controlling, or long term. This excludes insiders, directors, founders, 5 percent plus shareholders, cross holdings, government stakes except pensions, restricted or locked up shares, employee plans, and any entities with board influence, leaving only shares that are genuinely available for public trading.",
              ),
            'free_float_percent?': type('number').describe(
              'Percentage of total shares outstanding that are available for public trading, rounded to two decimal places.',
            ),
            'ticker?': type('string').describe('The primary ticker symbol for the stock.'),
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
})
