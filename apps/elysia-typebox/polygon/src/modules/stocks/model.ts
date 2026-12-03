import { t, type UnwrapSchema } from 'elysia'

export const StocksModel = {
  get_stocks_dev_trades_tickerParams: t.Object({ ticker: t.String() }),
  get_stocks_dev_trades_tickerQuery: t.Object({
    sip_timestamp: t.Optional(t.String()),
    'sip_timestamp.gt': t.Optional(t.String()),
    'sip_timestamp.gte': t.Optional(t.String()),
    'sip_timestamp.lt': t.Optional(t.String()),
    'sip_timestamp.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'sip_timestamp.desc' })),
  }),
  get_stocks_dev_trades_tickerResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        conditions: t.Optional(
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            description:
              'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          }),
        ),
        correction: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The trade correction indicator.',
          }),
        ),
        exchange: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        ),
        id: t.Optional(
          t.String({
            description:
              'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.',
          }),
        ),
        participant_timestamp: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the trade was actually generated at the exchange.',
          }),
        ),
        price: t.Number({
          format: 'double',
          description:
            'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.',
        }),
        sequence_number: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The sequence number represents the sequence in which trade events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11). Values reset after each trading session/day.',
        }),
        sip_timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
        }),
        size: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The size of a trade (also known as volume).',
        }),
        size_fraction: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The fractional size of a trade (also known as volume).',
        }),
        tape: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ',
          }),
        ),
        ticker: t.String({ description: 'The ticker symbol.' }),
        trf_id: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'The ID for the Trade Reporting Facility where the trade took place.',
          }),
        ),
        trf_timestamp: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy TRF (Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this trade.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_dev_trades_tickerResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilings10KVXSectionsQuery: t.Object({
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    section: t.Optional(t.UnionEnum(['business', 'risk_factors'], { default: undefined })),
    'section.any_of': t.Optional(t.UnionEnum(['business', 'risk_factors'], { default: undefined })),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    period_end: t.Optional(t.String()),
    'period_end.gt': t.Optional(t.String()),
    'period_end.gte': t.Optional(t.String()),
    'period_end.lt': t.Optional(t.String()),
    'period_end.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    sort: t.Optional(t.String({ default: 'period_end.desc' })),
  }),
  getStocksFilings10KVXSectionsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        cik: t.Optional(
          t.String({ description: 'SEC Central Index Key (10 digits, zero-padded).' }),
        ),
        filing_date: t.Optional(
          t.Date({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(t.String({ description: 'SEC URL source for the full filing.' })),
        period_end: t.Optional(
          t.Date({
            description: 'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
          }),
        ),
        section: t.Optional(
          t.String({
            description:
              "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
          }),
        ),
        text: t.Optional(
          t.String({
            description: 'Full raw text content of the section, including headers and formatting.',
          }),
        ),
        ticker: t.Optional(t.String({ description: 'Stock ticker symbol for the company.' })),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilings10KVXSectionsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilings10KVX0SectionsQuery: t.Object({
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    section: t.Optional(t.UnionEnum(['business', 'risk_factors'], { default: undefined })),
    'section.any_of': t.Optional(t.UnionEnum(['business', 'risk_factors'], { default: undefined })),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    period_end: t.Optional(t.String()),
    'period_end.gt': t.Optional(t.String()),
    'period_end.gte': t.Optional(t.String()),
    'period_end.lt': t.Optional(t.String()),
    'period_end.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    sort: t.Optional(t.String({ default: 'period_end.desc' })),
  }),
  getStocksFilings10KVX0SectionsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        cik: t.Optional(
          t.String({ description: 'SEC Central Index Key (10 digits, zero-padded).' }),
        ),
        filing_date: t.Optional(
          t.Date({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(t.String({ description: 'SEC URL source for the full filing.' })),
        period_end: t.Optional(
          t.Date({
            description: 'Period end date that the filing relates to (formatted as YYYY-MM-DD).',
          }),
        ),
        section: t.Optional(
          t.String({
            description:
              "Standardized section identifier from the filing (e.g. 'business', 'risk_factors', etc.).",
          }),
        ),
        text: t.Optional(
          t.String({
            description: 'Full raw text content of the section, including headers and formatting.',
          }),
        ),
        ticker: t.Optional(t.String({ description: 'Stock ticker symbol for the company.' })),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilings10KVX0SectionsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilings8KVXDisclosuresQuery: t.Object({
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.any_of': t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    tertiary_category: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    sort: t.Optional(t.String({ default: 'filing_date.desc' })),
  }),
  getStocksFilings8KVXDisclosuresResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        accession_number: t.Optional(
          t.String({
            description:
              "Unique SEC accession number for the filing (e.g., '0000320193-25-000010').",
          }),
        ),
        cik: t.Optional(
          t.String({ description: 'SEC Central Index Key of the filer (10 digits, zero-padded).' }),
        ),
        filing_date: t.Optional(
          t.String({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(
          t.String({
            description: 'Direct URL to the full submission text file for the filing on SEC EDGAR.',
          }),
        ),
        primary_category: t.Optional(
          t.String({
            description:
              "Top-level disclosure category (e.g., 'financial_results'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
          }),
        ),
        secondary_category: t.Optional(
          t.String({
            description:
              "Mid-level disclosure category (e.g., 'earnings_announcement'). See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
          }),
        ),
        supporting_text: t.Optional(
          t.String({
            description:
              'A verbatim excerpt from the filing text supporting the assigned categories.',
          }),
        ),
        tertiary_category: t.Optional(
          t.String({
            description:
              "Most specific disclosure category (e.g., 'quarterly_results'). Filtering on this column must use an exact match. See the full taxonomy at /stocks/taxonomies/vX/disclosures.",
          }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of ticker symbols for the filing company. Multiple symbols may indicate different share classes; empty if no ticker is currently mapped to the filer.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilings8KVXDisclosuresResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilings8KVXTextQuery: t.Object({
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    form_type: t.Optional(t.String()),
    'form_type.any_of': t.Optional(t.String()),
    'form_type.gt': t.Optional(t.String()),
    'form_type.gte': t.Optional(t.String()),
    'form_type.lt': t.Optional(t.String()),
    'form_type.lte': t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    sort: t.Optional(t.String({ default: 'filing_date.desc' })),
  }),
  getStocksFilings8KVXTextResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        accession_number: t.Optional(
          t.String({
            description:
              "SEC accession number uniquely identifying the filing (e.g., '0000004962-25-000002').",
          }),
        ),
        cik: t.Optional(
          t.String({ description: 'SEC Central Index Key (10 digits, zero-padded).' }),
        ),
        filing_date: t.Optional(
          t.Date({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(t.String({ description: 'SEC URL source for the full filing.' })),
        form_type: t.Optional(
          t.String({ description: "SEC form type (e.g., '8-K', '8-K/A' for amendments)." }),
        ),
        items_text: t.Optional(
          t.String({
            description:
              'Parsed text content from the 8-K filing, including item numbers and descriptions.',
          }),
        ),
        ticker: t.Optional(t.String({ description: 'Stock ticker symbol for the company.' })),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilings8KVXTextResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVX13FQuery: t.Object({
    filer_cik: t.Optional(t.String()),
    'filer_cik.any_of': t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    sort: t.Optional(t.String({ default: 'filing_date.desc' })),
  }),
  getStocksFilingsVX13FResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        accession_number: t.Optional(
          t.String({
            description:
              "Unique SEC accession number for the filing (e.g., '0000950123-24-011775').",
          }),
        ),
        cusip: t.Optional(t.String({ description: 'The CUSIP identifier for the held security.' })),
        file_number: t.Optional(
          t.String({ description: 'The 13F-specific file number assigned to the filer.' }),
        ),
        filer_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key (10 digits, zero-padded) of the filing entity.',
          }),
        ),
        filer_name: t.Optional(
          t.String({
            description:
              "Name of the institutional investment manager filing the report, as reported on the filing's cover page. Null for older text-format filings (before mid-2013), which do not report it in a structured field.",
          }),
        ),
        filing_date: t.Optional(
          t.Date({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(
          t.String({ description: 'Direct URL to the filing on the SEC EDGAR website.' }),
        ),
        film_number: t.Optional(t.String({ description: 'SEC EDGAR film number for the filing.' })),
        form_type: t.Optional(
          t.String({
            description:
              "SEC form type (e.g., '13F-HR' for holdings report, '13F-HR/A' for amended report).",
          }),
        ),
        investment_discretion: t.Optional(
          t.String({
            description:
              'Type of investment discretion. Possible values: SOLE, SHARED, DFND (defined).',
          }),
        ),
        issuer_name: t.Optional(
          t.String({ description: 'Name of the company whose securities are held.' }),
        ),
        market_value: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Market value of the holding in USD.',
          }),
        ),
        other_managers: t.Optional(
          t.Array(t.String(), {
            description:
              'List of names of other manager(s) sharing investment discretion over the reported holdings, if applicable.',
          }),
        ),
        period: t.Optional(
          t.Date({
            description: 'The quarter end date that the filing covers (formatted as YYYY-MM-DD).',
          }),
        ),
        put_call: t.Optional(
          t.String({
            description:
              'Indicates if the holding is a put or call option. Possible values: PUT, CALL, or empty for common stock.',
          }),
        ),
        shares_or_principal_amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of shares or principal amount held.',
          }),
        ),
        shares_or_principal_type: t.Optional(
          t.String({
            description:
              'Type of amount reported. Possible values: SH (shares), PRN (principal amount).',
          }),
        ),
        title_of_class: t.Optional(
          t.String({
            description: "Description of the class of securities held (e.g., 'COM', 'CL A').",
          }),
        ),
        voting_authority_none: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of shares with no voting authority.',
          }),
        ),
        voting_authority_shared: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of shares with shared voting authority.',
          }),
        ),
        voting_authority_sole: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of shares with sole voting authority.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVX13FResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVXForm3Query: t.Object({
    issuer_cik: t.Optional(t.String()),
    'issuer_cik.any_of': t.Optional(t.String()),
    owner_cik: t.Optional(t.String()),
    'owner_cik.any_of': t.Optional(t.String()),
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    form_type: t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 100 })),
    sort: t.Optional(t.String({ default: 'filing_date.desc' })),
  }),
  getStocksFilingsVXForm3Response200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        accession_number: t.Optional(
          t.String({
            description:
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
          }),
        ),
        aff_10b5_one: t.Optional(
          t.Boolean({
            description: 'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
          }),
        ),
        date_of_original_submission: t.Optional(
          t.Date({
            description:
              'Date of the original filing submission for amendment filings (3/A). Null for initial filings (formatted as YYYY-MM-DD).',
          }),
        ),
        direct_or_indirect: t.Optional(
          t.String({ description: "Whether ownership is direct ('D') or indirect ('I')." }),
        ),
        exercise_date: t.Optional(
          t.Date({
            description: 'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
          }),
        ),
        exercise_price: t.Optional(
          t.Number({
            format: 'double',
            description: 'Exercise or conversion price of derivative securities in USD.',
          }),
        ),
        filing_date: t.Optional(
          t.Date({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(
          t.String({ description: 'Direct URL to the filing on the SEC EDGAR website.' }),
        ),
        footnotes: t.Optional(
          t.Array(t.Object({ description: t.Optional(t.String()), id: t.Optional(t.String()) }), {
            description:
              'List of footnotes from the filing that are relevant to this row, each with an id and description.',
          }),
        ),
        form_type: t.Optional(
          t.String({
            description: "SEC form type ('3' for initial filing, '3/A' for amendments).",
          }),
        ),
        is_director: t.Optional(
          t.Boolean({ description: 'Whether the reporting owner is a director of the issuer.' }),
        ),
        is_officer: t.Optional(
          t.Boolean({ description: 'Whether the reporting owner is an officer of the issuer.' }),
        ),
        is_other: t.Optional(
          t.Boolean({
            description: 'Whether the reporting owner has another relationship with the issuer.',
          }),
        ),
        is_ten_percent_owner: t.Optional(
          t.Boolean({
            description:
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
          }),
        ),
        issuer_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          }),
        ),
        issuer_name: t.Optional(
          t.String({ description: 'Name of the issuer company as reported in the filing.' }),
        ),
        nature_of_ownership: t.Optional(
          t.String({
            description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
          }),
        ),
        not_subject_to_section_16: t.Optional(
          t.Boolean({
            description:
              'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
          }),
        ),
        officer_title: t.Optional(
          t.String({ description: 'Title of the officer, if the reporting owner is an officer.' }),
        ),
        owner_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
          }),
        ),
        owner_name: t.Optional(
          t.String({ description: 'Name of the reporting owner (individual or entity).' }),
        ),
        period_of_report: t.Optional(
          t.Date({
            description: 'Date of the event triggering the filing (formatted as YYYY-MM-DD).',
          }),
        ),
        remarks: t.Optional(
          t.String({ description: 'Additional remarks included in the filing.' }),
        ),
        security_title: t.Optional(
          t.String({
            description:
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
          }),
        ),
        security_type: t.Optional(
          t.String({ description: "Type of security ('non-derivative' or 'derivative')." }),
        ),
        shares_owned: t.Optional(
          t.Number({ format: 'double', description: 'Number of shares beneficially owned.' }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
          }),
        ),
        underlying_security_shares: t.Optional(
          t.Number({
            format: 'double',
            description: 'Number of underlying shares for derivative holdings.',
          }),
        ),
        underlying_security_title: t.Optional(
          t.String({ description: 'Title of the underlying security for derivative holdings.' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVXForm3Response400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVXForm4Query: t.Object({
    issuer_cik: t.Optional(t.String()),
    'issuer_cik.any_of': t.Optional(t.String()),
    owner_cik: t.Optional(t.String()),
    'owner_cik.any_of': t.Optional(t.String()),
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    form_type: t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    transaction_code: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 100 })),
    sort: t.Optional(t.String({ default: 'filing_date.desc' })),
  }),
  getStocksFilingsVXForm4Response200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        accession_number: t.Optional(
          t.String({
            description:
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
          }),
        ),
        aff_10b5_one: t.Optional(
          t.Boolean({
            description: 'Whether the transaction was made pursuant to a Rule 10b5-1 trading plan.',
          }),
        ),
        date_of_original_submission: t.Optional(
          t.Date({
            description:
              'Date of the original filing submission for amendment filings (4/A). Null for standard filings (formatted as YYYY-MM-DD).',
          }),
        ),
        deemed_execution_date: t.Optional(
          t.Date({
            description:
              'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
          }),
        ),
        direct_or_indirect: t.Optional(
          t.String({ description: "Whether ownership is direct ('D') or indirect ('I')." }),
        ),
        equity_swap_involved: t.Optional(
          t.Boolean({ description: 'Whether an equity swap was involved in the transaction.' }),
        ),
        exercise_date: t.Optional(
          t.Date({
            description: 'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
          }),
        ),
        exercise_price: t.Optional(
          t.Number({
            format: 'double',
            description: 'Exercise or conversion price of derivative securities in USD.',
          }),
        ),
        expiration_date: t.Optional(
          t.Date({
            description: 'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_date: t.Optional(
          t.Date({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(
          t.String({ description: 'Direct URL to the filing on the SEC EDGAR website.' }),
        ),
        footnotes: t.Optional(
          t.Array(t.Object({ description: t.Optional(t.String()), id: t.Optional(t.String()) }), {
            description:
              'List of footnotes from the filing that are relevant to this row, each with an id and description.',
          }),
        ),
        form_type: t.Optional(
          t.String({
            description: "SEC form type ('4' for standard filing, '4/A' for amendments).",
          }),
        ),
        is_director: t.Optional(
          t.Boolean({ description: 'Whether the reporting owner is a director of the issuer.' }),
        ),
        is_officer: t.Optional(
          t.Boolean({ description: 'Whether the reporting owner is an officer of the issuer.' }),
        ),
        is_other: t.Optional(
          t.Boolean({
            description: 'Whether the reporting owner has another relationship with the issuer.',
          }),
        ),
        is_ten_percent_owner: t.Optional(
          t.Boolean({
            description:
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
          }),
        ),
        issuer_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          }),
        ),
        issuer_name: t.Optional(
          t.String({ description: 'Name of the issuer company as reported in the filing.' }),
        ),
        nature_of_ownership: t.Optional(
          t.String({
            description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
          }),
        ),
        not_subject_to_section_16: t.Optional(
          t.Boolean({
            description:
              'Whether the reporting owner is not subject to Section 16 of the Securities Exchange Act.',
          }),
        ),
        officer_title: t.Optional(
          t.String({ description: 'Title of the officer, if the reporting owner is an officer.' }),
        ),
        owner_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
          }),
        ),
        owner_name: t.Optional(
          t.String({ description: 'Name of the reporting owner (individual or entity).' }),
        ),
        period_of_report: t.Optional(
          t.Date({
            description: 'Date of the event triggering the filing (formatted as YYYY-MM-DD).',
          }),
        ),
        record_type: t.Optional(
          t.String({
            description: "Type of record in the filing (e.g., 'transaction', 'holding').",
          }),
        ),
        remarks: t.Optional(
          t.String({ description: 'Additional remarks included in the filing.' }),
        ),
        security_title: t.Optional(
          t.String({
            description:
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
          }),
        ),
        security_type: t.Optional(
          t.String({ description: "Type of security ('non-derivative' or 'derivative')." }),
        ),
        shares_owned_following_transaction: t.Optional(
          t.Number({
            format: 'double',
            description: 'Total shares beneficially owned after the transaction.',
          }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
          }),
        ),
        transaction_acquired_disposed: t.Optional(
          t.String({ description: "Whether shares were acquired ('A') or disposed of ('D')." }),
        ),
        transaction_code: t.Optional(
          t.String({
            description:
              "SEC transaction code indicating the type of transaction (e.g., 'P' for purchase, 'S' for sale, 'A' for grant/award, 'M' for exercise/conversion).",
          }),
        ),
        transaction_date: t.Optional(
          t.Date({ description: 'Date of the transaction (formatted as YYYY-MM-DD).' }),
        ),
        transaction_price_per_share: t.Optional(
          t.Number({ format: 'double', description: 'Price per share of the transaction in USD.' }),
        ),
        transaction_shares: t.Optional(
          t.Number({
            format: 'double',
            description: 'Number of shares involved in the transaction.',
          }),
        ),
        transaction_timeliness: t.Optional(
          t.String({ description: "Timeliness of the filing: 'O' (on time) or 'L' (late)." }),
        ),
        transaction_value: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported.',
          }),
        ),
        underlying_security_shares: t.Optional(
          t.Number({
            format: 'double',
            description: 'Number of underlying shares for derivative transactions.',
          }),
        ),
        underlying_security_title: t.Optional(
          t.String({
            description: 'Title of the underlying security for derivative transactions.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVXForm4Response400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVXForm5Query: t.Object({
    issuer_cik: t.Optional(t.String()),
    'issuer_cik.any_of': t.Optional(t.String()),
    owner_cik: t.Optional(t.String()),
    'owner_cik.any_of': t.Optional(t.String()),
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    form_type: t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    transaction_code: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 100 })),
    sort: t.Optional(t.String({ default: 'filing_date.desc' })),
  }),
  getStocksFilingsVXForm5Response200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        accession_number: t.Optional(
          t.String({
            description:
              "Unique SEC accession number for the filing (e.g., '0001209191-25-012345').",
          }),
        ),
        aff_10b5_one: t.Optional(
          t.Boolean({
            description:
              'Whether the filing indicates a transaction made pursuant to a Rule 10b5-1 trading plan. Filing-level; null on filings before the checkbox was introduced (2023).',
          }),
        ),
        date_of_original_submission: t.Optional(
          t.Date({
            description:
              'Date of the original filing submission for amendment filings (5/A). Null for standard filings (formatted as YYYY-MM-DD).',
          }),
        ),
        deemed_execution_date: t.Optional(
          t.Date({
            description:
              'Deemed execution date if different from transaction date (formatted as YYYY-MM-DD).',
          }),
        ),
        direct_or_indirect: t.Optional(
          t.String({ description: "Whether ownership is direct ('D') or indirect ('I')." }),
        ),
        equity_swap_involved: t.Optional(
          t.Boolean({ description: 'Whether an equity swap was involved in the transaction.' }),
        ),
        exercise_date: t.Optional(
          t.Date({
            description: 'Date exercisable for derivative securities (formatted as YYYY-MM-DD).',
          }),
        ),
        exercise_price: t.Optional(
          t.Number({
            format: 'double',
            description: 'Exercise or conversion price of derivative securities in USD.',
          }),
        ),
        expiration_date: t.Optional(
          t.Date({
            description: 'Expiration date for derivative securities (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_date: t.Optional(
          t.Date({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(
          t.String({ description: 'Direct URL to the filing on the SEC EDGAR website.' }),
        ),
        footnotes: t.Optional(
          t.Array(t.Object({ description: t.Optional(t.String()), id: t.Optional(t.String()) }), {
            description:
              'List of footnotes from the filing that are relevant to this row, each with an id and description.',
          }),
        ),
        form3_holdings_reported: t.Optional(
          t.Boolean({
            description:
              'Whether the filing reports holdings that should have been reported on a Form 3. Filing-level, repeated on every row of the filing. Null if not stated.',
          }),
        ),
        form4_transactions_reported: t.Optional(
          t.Boolean({
            description:
              'Whether the filing reports transactions that should have been reported on a Form 4. Filing-level, repeated on every row of the filing. Null if not stated.',
          }),
        ),
        form_type: t.Optional(
          t.String({
            description: "SEC form type ('5' for standard filing, '5/A' for amendments).",
          }),
        ),
        is_director: t.Optional(
          t.Boolean({ description: 'Whether the reporting owner is a director of the issuer.' }),
        ),
        is_officer: t.Optional(
          t.Boolean({ description: 'Whether the reporting owner is an officer of the issuer.' }),
        ),
        is_other: t.Optional(
          t.Boolean({
            description: 'Whether the reporting owner has another relationship with the issuer.',
          }),
        ),
        is_ten_percent_owner: t.Optional(
          t.Boolean({
            description:
              'Whether the reporting owner holds 10% or more of a class of equity securities.',
          }),
        ),
        issuer_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          }),
        ),
        issuer_name: t.Optional(
          t.String({ description: 'Name of the issuer company as reported in the filing.' }),
        ),
        nature_of_ownership: t.Optional(
          t.String({
            description: "Nature of indirect ownership (e.g., 'By Trust', 'By Spouse').",
          }),
        ),
        not_subject_to_section_16: t.Optional(
          t.Boolean({
            description:
              'Whether the reporting owner is no longer subject to Section 16 of the Securities Exchange Act.',
          }),
        ),
        officer_title: t.Optional(
          t.String({ description: 'Title of the officer, if the reporting owner is an officer.' }),
        ),
        owner_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key of the reporting owner (10 digits, zero-padded).',
          }),
        ),
        owner_name: t.Optional(
          t.String({ description: 'Name of the reporting owner (individual or entity).' }),
        ),
        period_of_report: t.Optional(
          t.Date({
            description: 'End of the fiscal year the filing covers (formatted as YYYY-MM-DD).',
          }),
        ),
        record_type: t.Optional(
          t.String({ description: "Type of record in the filing ('transaction' or 'holding')." }),
        ),
        remarks: t.Optional(
          t.String({ description: 'Additional remarks included in the filing.' }),
        ),
        security_title: t.Optional(
          t.String({
            description:
              "Title or description of the security (e.g., 'Common Stock', 'Stock Option').",
          }),
        ),
        security_type: t.Optional(
          t.String({ description: "Type of security ('non_derivative' or 'derivative')." }),
        ),
        shares_owned_following_transaction: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total shares beneficially owned after the transaction, or currently held for holdings.',
          }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of ticker symbols for the issuer company. Multiple symbols may indicate different share classes.',
          }),
        ),
        transaction_acquired_disposed: t.Optional(
          t.String({ description: "Whether shares were acquired ('A') or disposed of ('D')." }),
        ),
        transaction_code: t.Optional(
          t.String({
            description:
              "SEC transaction code indicating the type of transaction (e.g., 'G' for gift, 'J' for other acquisition or disposition, 'A' for grant/award, 'S' for sale). Null for holdings.",
          }),
        ),
        transaction_date: t.Optional(
          t.Date({
            description: 'Date of the transaction, formatted as YYYY-MM-DD. Null for holdings.',
          }),
        ),
        transaction_form_type: t.Optional(
          t.String({
            description:
              "Form the transaction belongs to: '5' for a Form 5 transaction, or '4' for a Form 4 transaction reported late on this Form 5. Null for holdings.",
          }),
        ),
        transaction_price_per_share: t.Optional(
          t.Number({ format: 'double', description: 'Price per share of the transaction in USD.' }),
        ),
        transaction_shares: t.Optional(
          t.Number({
            format: 'double',
            description: 'Number of shares involved in the transaction.',
          }),
        ),
        transaction_timeliness: t.Optional(
          t.String({
            description:
              "Timeliness of the transaction: 'E' (early), 'L' (late), or 'O' (on time, or not stated). Always 'O' for holdings.",
          }),
        ),
        transaction_value: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total value of the transaction in USD (transaction_shares x transaction_price_per_share). Null when shares or price is not reported, and for holdings.',
          }),
        ),
        underlying_security_shares: t.Optional(
          t.Number({
            format: 'double',
            description: 'Number of underlying shares for derivative securities.',
          }),
        ),
        underlying_security_title: t.Optional(
          t.String({ description: 'Title of the underlying security for derivative securities.' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVXForm5Response400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_filings_vX_indexQuery: t.Object({
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    form_type: t.Optional(t.String()),
    'form_type.any_of': t.Optional(t.String()),
    'form_type.gt': t.Optional(t.String()),
    'form_type.gte': t.Optional(t.String()),
    'form_type.lt': t.Optional(t.String()),
    'form_type.lte': t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 1000 })),
    sort: t.Optional(t.String({ default: 'filing_date.desc' })),
  }),
  get_stocks_filings_vX_indexResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        accession_number: t.Optional(
          t.String({
            description:
              "SEC accession number uniquely identifying the filing (e.g., '0000320193-24-000123').",
          }),
        ),
        cik: t.Optional(
          t.String({ description: 'SEC Central Index Key (CIK) identifying the filing entity.' }),
        ),
        filing_date: t.Optional(
          t.Date({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        filing_url: t.Optional(
          t.String({ description: 'Direct URL to the filing on the SEC EDGAR website.' }),
        ),
        form_type: t.Optional(
          t.String({
            description: "SEC form type (e.g., '10-K', '10-Q', '8-K', 'S-1', '4', etc.).",
          }),
        ),
        issuer_name: t.Optional(
          t.String({ description: 'Name of the company or entity that submitted the filing.' }),
        ),
        ticker: t.Optional(
          t.String({ description: 'Stock ticker symbol for the filing entity, if available.' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_filings_vX_indexResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVXRiskFactorsQuery: t.Object({
    filing_date: t.Optional(t.String()),
    'filing_date.any_of': t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'filing_date.desc' })),
  }),
  getStocksFilingsVXRiskFactorsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        cik: t.Optional(
          t.String({ description: 'SEC Central Index Key (10 digits, zero-padded).' }),
        ),
        filing_date: t.Optional(
          t.String({
            description: 'Date when the filing was submitted to the SEC (formatted as YYYY-MM-DD).',
          }),
        ),
        primary_category: t.Optional(t.String({ description: 'Top-level risk category' })),
        secondary_category: t.Optional(t.String({ description: 'Mid-level risk category' })),
        supporting_text: t.Optional(
          t.String({ description: 'Snippet of text to support the given label' }),
        ),
        tertiary_category: t.Optional(
          t.String({ description: 'Most specific risk classification' }),
        ),
        ticker: t.Optional(t.String({ description: 'Stock ticker symbol for the company.' })),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFilingsVXRiskFactorsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFinancialsV1BalanceSheetsQuery: t.Object({
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    period_end: t.Optional(t.String()),
    'period_end.gt': t.Optional(t.String()),
    'period_end.gte': t.Optional(t.String()),
    'period_end.lt': t.Optional(t.String()),
    'period_end.lte': t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fiscal_quarter: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timeframe: t.Optional(t.String()),
    'timeframe.any_of': t.Optional(t.String()),
    'timeframe.gt': t.Optional(t.String()),
    'timeframe.gte': t.Optional(t.String()),
    'timeframe.lt': t.Optional(t.String()),
    'timeframe.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'period_end.asc' })),
  }),
  getStocksFinancialsV1BalanceSheetsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        accounts_payable: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Amounts owed to suppliers and vendors for goods and services purchased on credit.',
          }),
        ),
        accrued_and_other_current_liabilities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Current liabilities not classified elsewhere, including accrued expenses, taxes payable, and other obligations due within one year.',
          }),
        ),
        accumulated_other_comprehensive_income: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cumulative gains and losses that bypass the income statement, including foreign currency translation adjustments and unrealized gains/losses on securities.',
          }),
        ),
        additional_paid_in_capital: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Amount received from shareholders in excess of the par or stated value of shares issued.',
          }),
        ),
        cash_and_equivalents: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash on hand and short-term, highly liquid investments that are readily convertible to known amounts of cash.',
          }),
        ),
        cik: t.Optional(
          t.String({
            description:
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company's CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
          }),
        ),
        commitments_and_contingencies: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Disclosed amount related to contractual commitments and potential liabilities that may arise from uncertain future events.',
          }),
        ),
        common_stock: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Par or stated value of common shares outstanding representing basic ownership in the company.',
          }),
        ),
        debt_current: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Short-term borrowings and the current portion of long-term debt due within one year.',
          }),
        ),
        deferred_revenue_current: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Customer payments received in advance for goods or services to be delivered within one year.',
          }),
        ),
        filing_date: t.Optional(
          t.Date({
            description:
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
          }),
        ),
        fiscal_quarter: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
          }),
        ),
        fiscal_year: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The fiscal year for the reporting period.',
          }),
        ),
        goodwill: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Intangible asset representing the excess of purchase price over fair value of net assets acquired in business combinations.',
          }),
        ),
        intangible_assets_net: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Intangible assets other than goodwill, including patents, trademarks, and customer relationships, net of accumulated amortization.',
          }),
        ),
        inventories: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Raw materials, work-in-process, and finished goods held for sale in the ordinary course of business.',
          }),
        ),
        long_term_debt_and_capital_lease_obligations: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Long-term borrowings and capital lease obligations with maturities greater than one year.',
          }),
        ),
        noncontrolling_interest: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Equity in consolidated subsidiaries not owned by the parent company, representing minority shareholders' ownership.",
          }),
        ),
        other_assets: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Non-current assets not classified elsewhere, including long-term investments, deferred tax assets, and other long-term assets.',
          }),
        ),
        other_current_assets: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Current assets not classified elsewhere, including prepaid expenses, taxes receivable, and other assets expected to be converted to cash within one year.',
          }),
        ),
        other_equity: t.Optional(
          t.Number({
            format: 'double',
            description: "Equity components not classified elsewhere in shareholders' equity.",
          }),
        ),
        other_noncurrent_liabilities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Non-current liabilities not classified elsewhere, including deferred tax liabilities, pension obligations, and other long-term liabilities.',
          }),
        ),
        period_end: t.Optional(
          t.Date({
            description:
              'The last date of the reporting period, representing the specific point in time when the balance sheet snapshot was taken.',
          }),
        ),
        preferred_stock: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Par or stated value of preferred shares outstanding with preferential rights over common stock.',
          }),
        ),
        property_plant_equipment_net: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Tangible fixed assets used in operations, reported net of accumulated depreciation.',
          }),
        ),
        receivables: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Amounts owed to the company by customers and other parties, primarily accounts receivable, net of allowances for doubtful accounts.',
          }),
        ),
        retained_earnings_deficit: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cumulative net income earned by the company less dividends paid to shareholders since inception.',
          }),
        ),
        short_term_investments: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Marketable securities and other investments with maturities of one year or less that are not classified as cash equivalents.',
          }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
          }),
        ),
        timeframe: t.String({
          description: 'The reporting period type. Possible values include: quarterly, annual.',
        }),
        total_assets: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Sum of all current and non-current assets representing everything the company owns or controls.',
          }),
        ),
        total_current_assets: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Sum of all current assets expected to be converted to cash, sold, or consumed within one year.',
          }),
        ),
        total_current_liabilities: t.Optional(
          t.Number({
            format: 'double',
            description: 'Sum of all liabilities expected to be settled within one year.',
          }),
        ),
        total_equity: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Sum of all equity components representing shareholders' total ownership interest in the company.",
          }),
        ),
        total_equity_attributable_to_parent: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Total shareholders' equity attributable to the parent company, excluding noncontrolling interests.",
          }),
        ),
        total_liabilities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Sum of all current and non-current liabilities representing everything the company owes.',
          }),
        ),
        total_liabilities_and_equity: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Sum of total liabilities and total equity, which should equal total assets per the fundamental accounting equation.',
          }),
        ),
        treasury_stock: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Cost of the company's own shares that have been repurchased and are held in treasury, typically reported as a negative value.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFinancialsV1BalanceSheetsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFinancialsV1CashFlowStatementsQuery: t.Object({
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    period_end: t.Optional(t.String()),
    'period_end.gt': t.Optional(t.String()),
    'period_end.gte': t.Optional(t.String()),
    'period_end.lt': t.Optional(t.String()),
    'period_end.lte': t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fiscal_quarter: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timeframe: t.Optional(t.String()),
    'timeframe.any_of': t.Optional(t.String()),
    'timeframe.gt': t.Optional(t.String()),
    'timeframe.gte': t.Optional(t.String()),
    'timeframe.lt': t.Optional(t.String()),
    'timeframe.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'period_end.asc' })),
  }),
  getStocksFinancialsV1CashFlowStatementsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        cash_from_operating_activities_continuing_operations: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash generated from continuing business operations before discontinued operations.',
          }),
        ),
        change_in_cash_and_equivalents: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Net change in cash and cash equivalents during the period, representing the sum of operating, investing, and financing cash flows plus currency effects.',
          }),
        ),
        change_in_other_operating_assets_and_liabilities_net: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Net change in working capital components including accounts receivable, inventory, accounts payable, and other operating items.',
          }),
        ),
        cik: t.Optional(
          t.String({
            description:
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
          }),
        ),
        depreciation_depletion_and_amortization: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Non-cash charges for the reduction in value of tangible and intangible assets over time.',
          }),
        ),
        dividends: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash payments to shareholders in the form of dividends, typically reported as negative values.',
          }),
        ),
        effect_of_currency_exchange_rate: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Impact of foreign exchange rate changes on cash and cash equivalents denominated in foreign currencies.',
          }),
        ),
        filing_date: t.Optional(
          t.Date({
            description:
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
          }),
        ),
        fiscal_quarter: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
          }),
        ),
        fiscal_year: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The fiscal year for the reporting period.',
          }),
        ),
        income_loss_from_discontinued_operations: t.Optional(
          t.Number({
            format: 'double',
            description:
              'After-tax income or loss from business operations that have been discontinued.',
          }),
        ),
        long_term_debt_issuances_repayments: t.Optional(
          t.Number({
            format: 'double',
            description: 'Net cash flows from issuing or repaying long-term debt obligations.',
          }),
        ),
        net_cash_from_financing_activities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total cash generated or used by financing activities, including debt issuance, debt repayment, dividends, and share transactions.',
          }),
        ),
        net_cash_from_financing_activities_continuing_operations: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash flows from financing activities of continuing operations before discontinued operations.',
          }),
        ),
        net_cash_from_financing_activities_discontinued_operations: t.Optional(
          t.Number({
            format: 'double',
            description: 'Cash flows from financing activities of discontinued business segments.',
          }),
        ),
        net_cash_from_investing_activities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total cash generated or used by investing activities, including capital expenditures, acquisitions, and asset sales.',
          }),
        ),
        net_cash_from_investing_activities_continuing_operations: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash flows from investing activities of continuing operations before discontinued operations.',
          }),
        ),
        net_cash_from_investing_activities_discontinued_operations: t.Optional(
          t.Number({
            format: 'double',
            description: 'Cash flows from investing activities of discontinued business segments.',
          }),
        ),
        net_cash_from_operating_activities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total cash generated or used by operating activities, representing cash flow from core business operations.',
          }),
        ),
        net_cash_from_operating_activities_discontinued_operations: t.Optional(
          t.Number({
            format: 'double',
            description: 'Cash flows from operating activities of discontinued business segments.',
          }),
        ),
        net_income: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Net income used as the starting point for operating cash flow calculations.',
          }),
        ),
        noncontrolling_interests: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash flows related to minority shareholders in consolidated subsidiaries.',
          }),
        ),
        other_cash_adjustments: t.Optional(
          t.Number({
            format: 'double',
            description: 'Other miscellaneous adjustments to cash flows not classified elsewhere.',
          }),
        ),
        other_financing_activities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash flows from financing activities not classified elsewhere, including share repurchases and other equity transactions.',
          }),
        ),
        other_investing_activities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash flows from investing activities not classified elsewhere, including acquisitions, divestitures, and investments.',
          }),
        ),
        other_operating_activities: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Other adjustments to reconcile net income to operating cash flow not classified elsewhere.',
          }),
        ),
        period_end: t.Optional(
          t.Date({
            description: 'The last date of the reporting period (formatted as YYYY-MM-DD).',
          }),
        ),
        purchase_of_property_plant_and_equipment: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash outflows for capital expenditures on fixed assets, typically reported as negative values.',
          }),
        ),
        sale_of_property_plant_and_equipment: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash inflows from disposing of fixed assets, typically reported as positive values.',
          }),
        ),
        short_term_debt_issuances_repayments: t.Optional(
          t.Number({
            format: 'double',
            description: 'Net cash flows from issuing or repaying short-term debt obligations.',
          }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
          }),
        ),
        timeframe: t.Optional(
          t.String({
            description:
              'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFinancialsV1CashFlowStatementsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksFinancialsV1IncomeStatementsQuery: t.Object({
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    period_end: t.Optional(t.String()),
    'period_end.gt': t.Optional(t.String()),
    'period_end.gte': t.Optional(t.String()),
    'period_end.lt': t.Optional(t.String()),
    'period_end.lte': t.Optional(t.String()),
    filing_date: t.Optional(t.String()),
    'filing_date.gt': t.Optional(t.String()),
    'filing_date.gte': t.Optional(t.String()),
    'filing_date.lt': t.Optional(t.String()),
    'filing_date.lte': t.Optional(t.String()),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fiscal_quarter: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_quarter.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timeframe: t.Optional(t.String()),
    'timeframe.any_of': t.Optional(t.String()),
    'timeframe.gt': t.Optional(t.String()),
    'timeframe.gte': t.Optional(t.String()),
    'timeframe.lt': t.Optional(t.String()),
    'timeframe.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'period_end.asc' })),
  }),
  getStocksFinancialsV1IncomeStatementsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        basic_earnings_per_share: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Earnings per share calculated using the weighted average number of basic shares outstanding. For TTM records, recalculated as TTM net income divided by average basic shares outstanding over the four quarters.',
          }),
        ),
        basic_shares_outstanding: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Weighted average number of common shares outstanding during the period, used in basic EPS calculation. For TTM records, represents the average over the four most recent quarters.',
          }),
        ),
        cik: t.Optional(
          t.String({
            description:
              "The company's Central Index Key (CIK), a unique identifier assigned by the U.S. Securities and Exchange Commission (SEC). You can look up a company’s CIK using the [SEC CIK Lookup tool](https://www.sec.gov/search-filings/cik-lookup).",
          }),
        ),
        consolidated_net_income_loss: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total net income or loss for the consolidated entity including all subsidiaries.',
          }),
        ),
        cost_of_revenue: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Direct costs attributable to the production of goods or services sold, also known as cost of goods sold (COGS).',
          }),
        ),
        depreciation_depletion_amortization: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Non-cash expenses representing the allocation of asset costs over their useful lives.',
          }),
        ),
        diluted_earnings_per_share: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Earnings per share calculated using diluted shares outstanding, including the effect of potentially dilutive securities. For TTM records, recalculated as TTM net income divided by average diluted shares outstanding over the four quarters.',
          }),
        ),
        diluted_shares_outstanding: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Weighted average number of shares outstanding including the dilutive effect of stock options, warrants, and convertible securities. For TTM records, represents the average over the four most recent quarters.',
          }),
        ),
        discontinued_operations: t.Optional(
          t.Number({
            format: 'double',
            description:
              'After-tax results from business segments that have been or will be disposed of.',
          }),
        ),
        ebitda: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Earnings before interest, taxes, depreciation, and amortization, a measure of operating performance.',
          }),
        ),
        equity_in_affiliates: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The company's share of income or losses from equity method investments in affiliated companies.",
          }),
        ),
        extraordinary_items: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Unusual and infrequent gains or losses that are both unusual in nature and infrequent in occurrence.',
          }),
        ),
        filing_date: t.Optional(
          t.Date({
            description:
              "The date of the most recent SEC filing that included this period's data. This is not necessarily the date this period was originally filed. Because SEC filings restate comparative data for prior periods, multiple records can share the same filing_date. For example, an annual 10-K reports three years of results, and a 10-Q includes prior period comparatives. To find the original filing date for a specific 10-K or 10-Q, use the SEC EDGAR filings index endpoint (/stocks/filings/vX/index).",
          }),
        ),
        fiscal_quarter: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The fiscal quarter number (1, 2, 3, or 4) for the reporting period.',
          }),
        ),
        fiscal_year: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The fiscal year for the reporting period.',
          }),
        ),
        gross_profit: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Revenue minus cost of revenue, representing profit before operating expenses.',
          }),
        ),
        income_before_income_taxes: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Pre-tax income calculated as operating income plus total other income/expense.',
          }),
        ),
        income_taxes: t.Optional(
          t.Number({
            format: 'double',
            description: 'Income tax expense or benefit for the period.',
          }),
        ),
        interest_expense: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cost of borrowed funds, including interest on debt and other financing obligations.',
          }),
        ),
        interest_income: t.Optional(
          t.Number({
            format: 'double',
            description: 'Income earned from interest-bearing investments and cash equivalents.',
          }),
        ),
        net_income_loss_attributable_common_shareholders: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Net income or loss available to common shareholders after preferred dividends and noncontrolling interests.',
          }),
        ),
        noncontrolling_interest: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The portion of net income attributable to minority shareholders in consolidated subsidiaries.',
          }),
        ),
        operating_income: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Income from operations calculated as gross profit minus total operating expenses, excluding non-operating items.',
          }),
        ),
        other_income_expense: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Non-operating income and expenses not related to the company's core business operations.",
          }),
        ),
        other_operating_expenses: t.Optional(
          t.Number({
            format: 'double',
            description: 'Operating expenses not classified in the main expense categories.',
          }),
        ),
        period_end: t.Optional(
          t.Date({
            description: 'The last date of the reporting period (formatted as YYYY-MM-DD).',
          }),
        ),
        preferred_stock_dividends_declared: t.Optional(
          t.Number({
            format: 'double',
            description: 'Dividends declared on preferred stock during the period.',
          }),
        ),
        research_development: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Expenses incurred for research and development activities to create new products or improve existing ones.',
          }),
        ),
        revenue: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Total revenue or net sales for the period, representing the company's gross income from operations.",
          }),
        ),
        selling_general_administrative: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Expenses related to selling products and general administrative costs not directly tied to production.',
          }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              'A list of ticker symbols under which the company is listed. Multiple symbols may indicate different share classes for the same company.',
          }),
        ),
        timeframe: t.Optional(
          t.String({
            description:
              'The reporting period type. Possible values include: quarterly, annual, trailing_twelve_months.',
          }),
        ),
        total_operating_expenses: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Sum of all operating expenses including cost of revenue, SG&A, R&D, depreciation, and other operating expenses.',
          }),
        ),
        total_other_income_expense: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Net total of all non-operating income and expenses including interest income, interest expense, and other items.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksFinancialsV1IncomeStatementsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_financials_v1_ratiosQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    cik: t.Optional(t.String()),
    'cik.any_of': t.Optional(t.String()),
    'cik.gt': t.Optional(t.String()),
    'cik.gte': t.Optional(t.String()),
    'cik.lt': t.Optional(t.String()),
    'cik.lte': t.Optional(t.String()),
    price: t.Optional(t.Number({ format: 'double' })),
    'price.gt': t.Optional(t.Number({ format: 'double' })),
    'price.gte': t.Optional(t.Number({ format: 'double' })),
    'price.lt': t.Optional(t.Number({ format: 'double' })),
    'price.lte': t.Optional(t.Number({ format: 'double' })),
    average_volume: t.Optional(t.Number({ format: 'double' })),
    'average_volume.gt': t.Optional(t.Number({ format: 'double' })),
    'average_volume.gte': t.Optional(t.Number({ format: 'double' })),
    'average_volume.lt': t.Optional(t.Number({ format: 'double' })),
    'average_volume.lte': t.Optional(t.Number({ format: 'double' })),
    market_cap: t.Optional(t.Number({ format: 'double' })),
    'market_cap.gt': t.Optional(t.Number({ format: 'double' })),
    'market_cap.gte': t.Optional(t.Number({ format: 'double' })),
    'market_cap.lt': t.Optional(t.Number({ format: 'double' })),
    'market_cap.lte': t.Optional(t.Number({ format: 'double' })),
    earnings_per_share: t.Optional(t.Number({ format: 'double' })),
    'earnings_per_share.gt': t.Optional(t.Number({ format: 'double' })),
    'earnings_per_share.gte': t.Optional(t.Number({ format: 'double' })),
    'earnings_per_share.lt': t.Optional(t.Number({ format: 'double' })),
    'earnings_per_share.lte': t.Optional(t.Number({ format: 'double' })),
    price_to_earnings: t.Optional(t.Number({ format: 'double' })),
    'price_to_earnings.gt': t.Optional(t.Number({ format: 'double' })),
    'price_to_earnings.gte': t.Optional(t.Number({ format: 'double' })),
    'price_to_earnings.lt': t.Optional(t.Number({ format: 'double' })),
    'price_to_earnings.lte': t.Optional(t.Number({ format: 'double' })),
    price_to_book: t.Optional(t.Number({ format: 'double' })),
    'price_to_book.gt': t.Optional(t.Number({ format: 'double' })),
    'price_to_book.gte': t.Optional(t.Number({ format: 'double' })),
    'price_to_book.lt': t.Optional(t.Number({ format: 'double' })),
    'price_to_book.lte': t.Optional(t.Number({ format: 'double' })),
    price_to_sales: t.Optional(t.Number({ format: 'double' })),
    'price_to_sales.gt': t.Optional(t.Number({ format: 'double' })),
    'price_to_sales.gte': t.Optional(t.Number({ format: 'double' })),
    'price_to_sales.lt': t.Optional(t.Number({ format: 'double' })),
    'price_to_sales.lte': t.Optional(t.Number({ format: 'double' })),
    price_to_cash_flow: t.Optional(t.Number({ format: 'double' })),
    'price_to_cash_flow.gt': t.Optional(t.Number({ format: 'double' })),
    'price_to_cash_flow.gte': t.Optional(t.Number({ format: 'double' })),
    'price_to_cash_flow.lt': t.Optional(t.Number({ format: 'double' })),
    'price_to_cash_flow.lte': t.Optional(t.Number({ format: 'double' })),
    price_to_free_cash_flow: t.Optional(t.Number({ format: 'double' })),
    'price_to_free_cash_flow.gt': t.Optional(t.Number({ format: 'double' })),
    'price_to_free_cash_flow.gte': t.Optional(t.Number({ format: 'double' })),
    'price_to_free_cash_flow.lt': t.Optional(t.Number({ format: 'double' })),
    'price_to_free_cash_flow.lte': t.Optional(t.Number({ format: 'double' })),
    dividend_yield: t.Optional(t.Number({ format: 'double' })),
    'dividend_yield.gt': t.Optional(t.Number({ format: 'double' })),
    'dividend_yield.gte': t.Optional(t.Number({ format: 'double' })),
    'dividend_yield.lt': t.Optional(t.Number({ format: 'double' })),
    'dividend_yield.lte': t.Optional(t.Number({ format: 'double' })),
    return_on_assets: t.Optional(t.Number({ format: 'double' })),
    'return_on_assets.gt': t.Optional(t.Number({ format: 'double' })),
    'return_on_assets.gte': t.Optional(t.Number({ format: 'double' })),
    'return_on_assets.lt': t.Optional(t.Number({ format: 'double' })),
    'return_on_assets.lte': t.Optional(t.Number({ format: 'double' })),
    return_on_equity: t.Optional(t.Number({ format: 'double' })),
    'return_on_equity.gt': t.Optional(t.Number({ format: 'double' })),
    'return_on_equity.gte': t.Optional(t.Number({ format: 'double' })),
    'return_on_equity.lt': t.Optional(t.Number({ format: 'double' })),
    'return_on_equity.lte': t.Optional(t.Number({ format: 'double' })),
    debt_to_equity: t.Optional(t.Number({ format: 'double' })),
    'debt_to_equity.gt': t.Optional(t.Number({ format: 'double' })),
    'debt_to_equity.gte': t.Optional(t.Number({ format: 'double' })),
    'debt_to_equity.lt': t.Optional(t.Number({ format: 'double' })),
    'debt_to_equity.lte': t.Optional(t.Number({ format: 'double' })),
    current: t.Optional(t.Number({ format: 'double' })),
    'current.gt': t.Optional(t.Number({ format: 'double' })),
    'current.gte': t.Optional(t.Number({ format: 'double' })),
    'current.lt': t.Optional(t.Number({ format: 'double' })),
    'current.lte': t.Optional(t.Number({ format: 'double' })),
    quick: t.Optional(t.Number({ format: 'double' })),
    'quick.gt': t.Optional(t.Number({ format: 'double' })),
    'quick.gte': t.Optional(t.Number({ format: 'double' })),
    'quick.lt': t.Optional(t.Number({ format: 'double' })),
    'quick.lte': t.Optional(t.Number({ format: 'double' })),
    cash: t.Optional(t.Number({ format: 'double' })),
    'cash.gt': t.Optional(t.Number({ format: 'double' })),
    'cash.gte': t.Optional(t.Number({ format: 'double' })),
    'cash.lt': t.Optional(t.Number({ format: 'double' })),
    'cash.lte': t.Optional(t.Number({ format: 'double' })),
    ev_to_sales: t.Optional(t.Number({ format: 'double' })),
    'ev_to_sales.gt': t.Optional(t.Number({ format: 'double' })),
    'ev_to_sales.gte': t.Optional(t.Number({ format: 'double' })),
    'ev_to_sales.lt': t.Optional(t.Number({ format: 'double' })),
    'ev_to_sales.lte': t.Optional(t.Number({ format: 'double' })),
    ev_to_ebitda: t.Optional(t.Number({ format: 'double' })),
    'ev_to_ebitda.gt': t.Optional(t.Number({ format: 'double' })),
    'ev_to_ebitda.gte': t.Optional(t.Number({ format: 'double' })),
    'ev_to_ebitda.lt': t.Optional(t.Number({ format: 'double' })),
    'ev_to_ebitda.lte': t.Optional(t.Number({ format: 'double' })),
    enterprise_value: t.Optional(t.Number({ format: 'double' })),
    'enterprise_value.gt': t.Optional(t.Number({ format: 'double' })),
    'enterprise_value.gte': t.Optional(t.Number({ format: 'double' })),
    'enterprise_value.lt': t.Optional(t.Number({ format: 'double' })),
    'enterprise_value.lte': t.Optional(t.Number({ format: 'double' })),
    free_cash_flow: t.Optional(t.Number({ format: 'double' })),
    'free_cash_flow.gt': t.Optional(t.Number({ format: 'double' })),
    'free_cash_flow.gte': t.Optional(t.Number({ format: 'double' })),
    'free_cash_flow.lt': t.Optional(t.Number({ format: 'double' })),
    'free_cash_flow.lte': t.Optional(t.Number({ format: 'double' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'ticker.asc' })),
  }),
  get_stocks_financials_v1_ratiosResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        average_volume: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Average trading volume over the last 30 trading days, providing context for liquidity.',
          }),
        ),
        cash: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cash ratio, calculated as cash and cash equivalents divided by current liabilities, measuring the most liquid form of liquidity coverage.',
          }),
        ),
        cik: t.Optional(
          t.String({
            description:
              'Central Index Key (CIK) number assigned by the SEC to identify the company.',
          }),
        ),
        current: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Current ratio, calculated as total current assets divided by total current liabilities, measuring short-term liquidity.',
          }),
        ),
        date: t.String({
          description:
            'Date for which the ratios are calculated, representing the trading date with available price data.',
        }),
        debt_to_equity: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Debt-to-equity ratio, calculated as total debt (current debt plus long-term debt) divided by total shareholders' equity, measuring financial leverage.",
          }),
        ),
        dividend_yield: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Dividend yield, calculated as annual dividends per share divided by stock price, measuring the income return on investment.',
          }),
        ),
        earnings_per_share: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Earnings per share, calculated as trailing twelve months (TTM) net income available to common shareholders divided by point-in-time shares outstanding as of the price date, assuming all shares of other share classes are converted to this share class. This is not weighted average basic or diluted shares outstanding, so this value will not match the reported basic or diluted EPS on the income statements endpoint.',
          }),
        ),
        enterprise_value: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Enterprise value, calculated as market capitalization plus total debt minus cash and cash equivalents, representing total company value.',
          }),
        ),
        ev_to_ebitda: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Enterprise value to EBITDA ratio, calculated as enterprise value divided by EBITDA, measuring company valuation relative to earnings before interest, taxes, depreciation, and amortization.',
          }),
        ),
        ev_to_sales: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Enterprise value to sales ratio, calculated as enterprise value divided by revenue, measuring company valuation relative to sales.',
          }),
        ),
        free_cash_flow: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Free cash flow, calculated as operating cash flow minus capital expenditures (purchase of property, plant, and equipment).',
          }),
        ),
        market_cap: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Market capitalization, calculated as stock price multiplied by total shares outstanding.',
          }),
        ),
        price: t.Number({
          format: 'double',
          description:
            'Stock price used in ratio calculations, typically the closing price for the given date.',
        }),
        price_to_book: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Price-to-book ratio, calculated as stock price divided by book value per share, comparing market value to book value.',
          }),
        ),
        price_to_cash_flow: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Price-to-cash-flow ratio, calculated as stock price divided by operating cash flow per share. Only calculated when operating cash flow per share is positive.',
          }),
        ),
        price_to_earnings: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Price-to-earnings ratio, calculated as stock price divided by earnings per share. Only calculated when earnings per share is positive.',
          }),
        ),
        price_to_free_cash_flow: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Price-to-free-cash-flow ratio, calculated as stock price divided by free cash flow per share. Only calculated when free cash flow per share is positive.',
          }),
        ),
        price_to_sales: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Price-to-sales ratio, calculated as stock price divided by revenue per share, measuring valuation relative to sales.',
          }),
        ),
        quick: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Quick ratio (acid-test ratio), calculated as (current assets minus inventories) divided by current liabilities, measuring immediate liquidity.',
          }),
        ),
        return_on_assets: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Return on assets ratio, calculated as net income divided by total assets, measuring how efficiently a company uses its assets to generate profit.',
          }),
        ),
        return_on_equity: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Return on equity ratio, calculated as net income divided by total shareholders' equity, measuring profitability relative to shareholders' equity.",
          }),
        ),
        ticker: t.String({ description: 'Stock ticker symbol for the company.' }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_financials_v1_ratiosResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_insiders_vX_activityQuery: t.Object({
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    issuer_cik: t.Optional(t.String()),
    'issuer_cik.any_of': t.Optional(t.String()),
    transaction_date: t.Optional(t.String()),
    'transaction_date.gt': t.Optional(t.String()),
    'transaction_date.gte': t.Optional(t.String()),
    'transaction_date.lt': t.Optional(t.String()),
    'transaction_date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 100 })),
    sort: t.Optional(t.String({ default: 'transaction_date.desc' })),
  }),
  get_stocks_insiders_vX_activityResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        issuer_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          }),
        ),
        issuer_name: t.Optional(
          t.String({ description: 'Name of the issuer company as reported in the filings.' }),
        ),
        last_filing_date: t.Optional(
          t.Date({
            description:
              'Filing date of the latest filing that reported one of these transactions (formatted as YYYY-MM-DD). Transactions are usually filed within two business days.',
          }),
        ),
        net_shares: t.Number({
          format: 'double',
          description: 'Shares purchased minus shares sold.',
        }),
        net_value: t.Number({
          format: 'double',
          description: 'Value purchased minus value sold in USD.',
        }),
        planned_purchase_value: t.Number({
          format: 'double',
          description:
            'Value of shares purchased under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
        }),
        planned_sale_value: t.Number({
          format: 'double',
          description:
            'Value of shares sold under a Rule 10b5-1 trading plan in USD. Zero on filings before the plan checkbox was introduced in 2023.',
        }),
        purchase_count: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of open-market purchase transactions.',
        }),
        purchase_shares: t.Number({ format: 'double', description: 'Shares purchased.' }),
        purchase_value: t.Number({
          format: 'double',
          description: 'Value of shares purchased in USD.',
        }),
        purchaser_count: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of distinct insiders who purchased.',
        }),
        sale_count: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of open-market sale transactions.',
        }),
        sale_shares: t.Number({ format: 'double', description: 'Shares sold.' }),
        sale_value: t.Number({ format: 'double', description: 'Value of shares sold in USD.' }),
        seller_count: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of distinct insiders who sold.',
        }),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              'Ticker symbols of the issuer as of the transaction date. Multiple symbols may indicate different share classes; the totals cover the issuer, not each ticker.',
          }),
        ),
        transaction_date: t.Optional(
          t.Date({ description: 'Date of the transactions (formatted as YYYY-MM-DD).' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_insiders_vX_activityResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_insiders_vX_holdingsQuery: t.Object({
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    issuer_cik: t.Optional(t.String()),
    'issuer_cik.any_of': t.Optional(t.String()),
    owner_cik: t.Optional(t.String()),
    'owner_cik.any_of': t.Optional(t.String()),
    last_filing_date: t.Optional(t.String()),
    'last_filing_date.gt': t.Optional(t.String()),
    'last_filing_date.gte': t.Optional(t.String()),
    'last_filing_date.lt': t.Optional(t.String()),
    'last_filing_date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 100 })),
    sort: t.Optional(t.String({ default: 'last_filing_date.desc' })),
  }),
  get_stocks_insiders_vX_holdingsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        filing_count: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of Form 3, 4, and 5 filings by the owner for this issuer.',
        }),
        first_filing_date: t.Optional(
          t.Date({
            description:
              "Date of the owner's first Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD). Filings begin in 2003.",
          }),
        ),
        issuer_cik: t.Optional(
          t.String({
            description: 'SEC Central Index Key of the issuer company (10 digits, zero-padded).',
          }),
        ),
        issuer_name: t.Optional(
          t.String({
            description: 'Name of the issuer company as reported in the most recent filing.',
          }),
        ),
        last_filing_date: t.Optional(
          t.Date({
            description:
              "Date of the owner's most recent Form 3, 4, or 5 filing for this issuer (formatted as YYYY-MM-DD).",
          }),
        ),
        officer_title: t.Optional(
          t.String({
            description:
              'Title of the officer in the most recent filing, if the reporting owner is an officer.',
          }),
        ),
        oldest_position_date: t.Optional(
          t.Date({
            description:
              'Earliest as_of_date among the summed positions (formatted as YYYY-MM-DD). A date far behind last_filing_date means at least one position has not been restated recently and may be stale.',
          }),
        ),
        owner_cik: t.Optional(
          t.String({
            description:
              'SEC Central Index Key of the reporting owner (10 digits, zero-padded). Stable across issuers and years; use it to follow a person through the Form 3, 4, and 5 endpoints.',
          }),
        ),
        owner_name: t.Optional(
          t.String({
            description:
              'Name of the reporting owner (individual or entity) as reported in the most recent filing.',
          }),
        ),
        ownership_pct: t.Optional(
          t.Number({
            format: 'double',
            description:
              "shares_owned as a percentage of the issuer's shares outstanding (largest share class) as of last_filing_date. Absent when shares outstanding is not available for the issuer.",
          }),
        ),
        position_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Number of positions summed into shares_owned: one for direct holdings plus one per indirect vehicle.',
          }),
        ),
        roles: t.Optional(
          t.Array(t.String(), {
            description:
              'Relationships of the reporting owner to the issuer in the most recent filing. Possible values: director, officer, ten_percent_owner, other.',
          }),
        ),
        shares_owned: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Shares of the issuer's non-derivative securities the owner holds: the sum of the latest reported balance of each position (direct, and each indirect vehicle) across their Form 3, 4, and 5 filings. As filed, not adjusted for splits. Unexercised options and other derivative securities are not included. Absent when the owner has never reported a share balance.",
          }),
        ),
        shares_owned_direct: t.Optional(
          t.Number({
            format: 'double',
            description: "Shares held directly, in the owner's own name.",
          }),
        ),
        shares_owned_indirect: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Shares held indirectly through trusts, LLCs, family members, and other vehicles.',
          }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description:
              "Ticker symbols of the issuer as of the owner's most recent filing. Multiple symbols may indicate different share classes.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_insiders_vX_holdingsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_taxonomies_vX_disclosuresQuery: t.Object({
    taxonomy: t.Optional(t.String()),
    'taxonomy.any_of': t.Optional(t.String()),
    'taxonomy.gt': t.Optional(t.String()),
    'taxonomy.gte': t.Optional(t.String()),
    'taxonomy.lt': t.Optional(t.String()),
    'taxonomy.lte': t.Optional(t.String()),
    primary_category: t.Optional(t.String()),
    'primary_category.any_of': t.Optional(t.String()),
    'primary_category.gt': t.Optional(t.String()),
    'primary_category.gte': t.Optional(t.String()),
    'primary_category.lt': t.Optional(t.String()),
    'primary_category.lte': t.Optional(t.String()),
    secondary_category: t.Optional(t.String()),
    'secondary_category.any_of': t.Optional(t.String()),
    'secondary_category.gt': t.Optional(t.String()),
    'secondary_category.gte': t.Optional(t.String()),
    'secondary_category.lt': t.Optional(t.String()),
    'secondary_category.lte': t.Optional(t.String()),
    tertiary_category: t.Optional(t.String()),
    'tertiary_category.any_of': t.Optional(t.String()),
    'tertiary_category.gt': t.Optional(t.String()),
    'tertiary_category.gte': t.Optional(t.String()),
    'tertiary_category.lt': t.Optional(t.String()),
    'tertiary_category.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 200 })),
    sort: t.Optional(t.String({ default: 'taxonomy.desc' })),
  }),
  get_stocks_taxonomies_vX_disclosuresResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        description: t.Optional(
          t.String({
            description:
              'Detailed explanation of what the disclosure category covers, including typical examples.',
          }),
        ),
        primary_category: t.Optional(t.String({ description: 'Top-level disclosure category.' })),
        secondary_category: t.Optional(t.String({ description: 'Mid-level disclosure category.' })),
        taxonomy: t.String({
          description: "Taxonomy version that defines this classification (e.g., '1.0').",
        }),
        tertiary_category: t.Optional(
          t.String({ description: 'Most specific disclosure category.' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_taxonomies_vX_disclosuresResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksTaxonomiesVXRiskFactorsQuery: t.Object({
    taxonomy: t.Optional(t.Number({ format: 'double' })),
    'taxonomy.gt': t.Optional(t.Number({ format: 'double' })),
    'taxonomy.gte': t.Optional(t.Number({ format: 'double' })),
    'taxonomy.lt': t.Optional(t.Number({ format: 'double' })),
    'taxonomy.lte': t.Optional(t.Number({ format: 'double' })),
    primary_category: t.Optional(t.String()),
    'primary_category.any_of': t.Optional(t.String()),
    'primary_category.gt': t.Optional(t.String()),
    'primary_category.gte': t.Optional(t.String()),
    'primary_category.lt': t.Optional(t.String()),
    'primary_category.lte': t.Optional(t.String()),
    secondary_category: t.Optional(t.String()),
    'secondary_category.any_of': t.Optional(t.String()),
    'secondary_category.gt': t.Optional(t.String()),
    'secondary_category.gte': t.Optional(t.String()),
    'secondary_category.lt': t.Optional(t.String()),
    'secondary_category.lte': t.Optional(t.String()),
    tertiary_category: t.Optional(t.String()),
    'tertiary_category.any_of': t.Optional(t.String()),
    'tertiary_category.gt': t.Optional(t.String()),
    'tertiary_category.gte': t.Optional(t.String()),
    'tertiary_category.lt': t.Optional(t.String()),
    'tertiary_category.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 200 })),
    sort: t.Optional(t.String({ default: 'taxonomy.desc' })),
  }),
  getStocksTaxonomiesVXRiskFactorsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        description: t.Optional(
          t.String({
            description:
              'Detailed explanation of what this risk category encompasses, including specific examples and potential impacts',
          }),
        ),
        primary_category: t.Optional(t.String({ description: 'Top-level risk category' })),
        secondary_category: t.Optional(t.String({ description: 'Mid-level risk category' })),
        taxonomy: t.Number({
          format: 'double',
          description: "Version identifier (e.g., '1.0', '1.1') for the taxonomy",
        }),
        tertiary_category: t.Optional(
          t.String({ description: 'Most specific risk classification' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksTaxonomiesVXRiskFactorsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_v1_dividendsQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    ex_dividend_date: t.Optional(t.String()),
    'ex_dividend_date.gt': t.Optional(t.String()),
    'ex_dividend_date.gte': t.Optional(t.String()),
    'ex_dividend_date.lt': t.Optional(t.String()),
    'ex_dividend_date.lte': t.Optional(t.String()),
    frequency: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'frequency.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'frequency.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'frequency.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'frequency.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    distribution_type: t.Optional(
      t.UnionEnum(['recurring', 'special', 'supplemental', 'irregular', 'unknown'], {
        default: undefined,
      }),
    ),
    'distribution_type.any_of': t.Optional(
      t.UnionEnum(['recurring', 'special', 'supplemental', 'irregular', 'unknown'], {
        default: undefined,
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'ticker.asc' })),
  }),
  get_stocks_v1_dividendsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        cash_amount: t.Optional(
          t.Number({
            format: 'double',
            description: 'Original dividend amount per share in the specified currency',
          }),
        ),
        currency: t.Optional(
          t.String({ description: 'Currency code for the dividend payment (e.g., USD, CAD)' }),
        ),
        declaration_date: t.Optional(
          t.Date({ description: 'Date when the company officially announced the dividend' }),
        ),
        distribution_type: t.String({
          description:
            "Classification describing the nature of this dividend's recurrence pattern: recurring (paid on a regular schedule), special (one-time or commemorative), supplemental (extra beyond the regular schedule), irregular (unpredictable or non-recurring), unknown (cannot be classified from available data)",
        }),
        ex_dividend_date: t.Optional(
          t.Date({ description: 'Date when the stock begins trading without the dividend value' }),
        ),
        frequency: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              "How many times per year this dividend is expected to occur. A value of 0 means the distribution is non-recurring or irregular (e.g., special, supplemental, or a one-off dividend). Other possible values include 1 (annual), 2 (semi-annual), 3 (trimester), 4 (quarterly), 12 (monthly), 24 (bi-monthly), 52 (weekly), 104 (bi-weekly), and 365 (daily) depending on the issuer's declared or inferred payout cadence.",
          }),
        ),
        historical_adjustment_factor: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Cumulative adjustment factor used to offset dividend effects on historical prices. To adjust a historical price for dividends: for a price on date D, find the first dividend whose `ex_dividend_date` is after date D and multiply the price by that dividend's `historical_adjustment_factor`.",
          }),
        ),
        id: t.Optional(t.String({ description: 'Unique identifier for each dividend record' })),
        pay_date: t.Optional(
          t.Date({ description: 'Date when the dividend payment is distributed to shareholders' }),
        ),
        record_date: t.Optional(
          t.Date({
            description:
              'Date when shareholders must be on record to be eligible for the dividend payment',
          }),
        ),
        split_adjusted_cash_amount: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Dividend amount adjusted for stock splits that occurred after the dividend was paid, expressed on a current share basis',
          }),
        ),
        ticker: t.Optional(
          t.String({ description: 'Stock symbol for the company issuing the dividend' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_v1_dividendsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_v1_exchangesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  get_stocks_v1_exchangesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        acronym: t.Optional(
          t.String({ description: 'Short acronym or abbreviation (may be null for some venues).' }),
        ),
        id: t.String({ description: 'Numeric identifier for the trading venue or exchange.' }),
        locale: t.String({ description: 'Geographic location code.' }),
        mic: t.Optional(
          t.String({
            description:
              'Market Identifier Code (MIC) - ISO 10383 standard four-character code for the market (may be empty for some venues).',
          }),
        ),
        name: t.String({
          description: 'Full official name of the exchange, trading venue, or reporting facility.',
        }),
        operating_mic: t.Optional(
          t.String({
            description:
              'Operating Market Identifier Code - identifies the specific operating entity or parent organization.',
          }),
        ),
        participant_id: t.Optional(
          t.String({
            description:
              'Single-character participant identifier used in market data feeds and trade reporting.',
          }),
        ),
        type: t.String({
          description:
            "Type of trading venue: 'exchange' for stock exchanges, 'TRF' for Trade Reporting Facilities, 'SIP' for Securities Information Processors, 'ORF' for OTC Reporting Facility.",
        }),
        url: t.Optional(
          t.String({
            description: 'Official website URL of the organization operating the venue.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_v1_exchangesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksV1ShortInterestQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    days_to_cover: t.Optional(t.Number({ format: 'double' })),
    'days_to_cover.any_of': t.Optional(t.String()),
    'days_to_cover.gt': t.Optional(t.Number({ format: 'double' })),
    'days_to_cover.gte': t.Optional(t.Number({ format: 'double' })),
    'days_to_cover.lt': t.Optional(t.Number({ format: 'double' })),
    'days_to_cover.lte': t.Optional(t.Number({ format: 'double' })),
    settlement_date: t.Optional(t.String()),
    'settlement_date.any_of': t.Optional(t.String()),
    'settlement_date.gt': t.Optional(t.String()),
    'settlement_date.gte': t.Optional(t.String()),
    'settlement_date.lt': t.Optional(t.String()),
    'settlement_date.lte': t.Optional(t.String()),
    avg_daily_volume: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'avg_daily_volume.any_of': t.Optional(t.String()),
    'avg_daily_volume.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'avg_daily_volume.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'avg_daily_volume.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'avg_daily_volume.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 10 })),
    sort: t.Optional(t.String({ default: 'ticker.asc' })),
  }),
  getStocksV1ShortInterestResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        avg_daily_volume: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The average daily trading volume for the stock over a specified period, typically used to contextualize short interest.',
        }),
        days_to_cover: t.Number({
          format: 'double',
          description:
            'Calculated as short_interest divided by avg_daily_volume, representing the estimated number of days it would take to cover all short positions based on average trading volume.',
        }),
        settlement_date: t.String({
          description:
            'The date (formatted as YYYY-MM-DD) on which the short interest data is considered settled, typically based on exchange reporting schedules.',
        }),
        short_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The total number of shares that have been sold short but have not yet been covered or closed out.',
          }),
        ),
        ticker: t.Optional(t.String({ description: 'The primary ticker symbol for the stock.' })),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksV1ShortInterestResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getStocksV1ShortVolumeQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    short_volume_ratio: t.Optional(t.Number({ format: 'double' })),
    'short_volume_ratio.any_of': t.Optional(t.String()),
    'short_volume_ratio.gt': t.Optional(t.Number({ format: 'double' })),
    'short_volume_ratio.gte': t.Optional(t.Number({ format: 'double' })),
    'short_volume_ratio.lt': t.Optional(t.Number({ format: 'double' })),
    'short_volume_ratio.lte': t.Optional(t.Number({ format: 'double' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 10 })),
    sort: t.Optional(t.String({ default: 'ticker.asc' })),
  }),
  getStocksV1ShortVolumeResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        adf_short_volume: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Short volume reported via the Alternative Display Facility (ADF), excluding exempt volume.',
          }),
        ),
        adf_short_volume_exempt: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Short volume reported via ADF that was marked as exempt.',
          }),
        ),
        date: t.String({
          description: 'The date of trade activity reported in the format YYYY-MM-DD',
        }),
        exempt_volume: t.Optional(
          t.Number({
            format: 'double',
            description: 'Portion of short volume that was marked as exempt from regulation SHO.',
          }),
        ),
        nasdaq_carteret_short_volume: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              "Short volume reported from Nasdaq's Carteret facility, excluding exempt volume.",
          }),
        ),
        nasdaq_carteret_short_volume_exempt: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Short volume from Nasdaq Carteret that was marked as exempt.',
          }),
        ),
        nasdaq_chicago_short_volume: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              "Short volume reported from Nasdaq's Chicago facility, excluding exempt volume.",
          }),
        ),
        nasdaq_chicago_short_volume_exempt: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Short volume from Nasdaq Chicago that was marked as exempt.',
          }),
        ),
        non_exempt_volume: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Portion of short volume that was not exempt from regulation SHO (i.e., short_volume - exempt_volume).',
          }),
        ),
        nyse_short_volume: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Short volume reported from NYSE facilities, excluding exempt volume.',
          }),
        ),
        nyse_short_volume_exempt: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Short volume from NYSE facilities that was marked as exempt.',
          }),
        ),
        short_volume: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total number of shares sold short across all venues for the ticker on the given date.',
          }),
        ),
        short_volume_ratio: t.Optional(
          t.Number({
            format: 'float',
            description:
              'The percentage of total volume that was sold short. Calculated as (short_volume / total_volume) * 100.',
          }),
        ),
        ticker: t.Optional(t.String({ description: 'The primary ticker symbol for the stock.' })),
        total_volume: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Total reported volume across all venues for the ticker on the given date.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getStocksV1ShortVolumeResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_v1_splitsQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    execution_date: t.Optional(t.String()),
    'execution_date.gt': t.Optional(t.String()),
    'execution_date.gte': t.Optional(t.String()),
    'execution_date.lt': t.Optional(t.String()),
    'execution_date.lte': t.Optional(t.String()),
    adjustment_type: t.Optional(
      t.UnionEnum(['forward_split', 'reverse_split', 'stock_dividend'], { default: undefined }),
    ),
    'adjustment_type.any_of': t.Optional(
      t.UnionEnum(['forward_split', 'reverse_split', 'stock_dividend'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'execution_date.desc' })),
  }),
  get_stocks_v1_splitsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        adjustment_type: t.String({
          description:
            'Classification of the share-change event. Possible values include: forward_split (share count increases), reverse_split (share count decreases), stock_dividend (shares issued as a dividend)',
        }),
        execution_date: t.Optional(
          t.Date({
            description:
              'Date when the stock split takes effect. The adjustment is applied overnight. On the prior trading day, the post-market session is the last session that shows pre-split prices. On the execution date, all trading is already adjusted for the split. This includes the pre-market session.',
          }),
        ),
        historical_adjustment_factor: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Cumulative adjustment factor used to offset split effects on historical prices. To adjust a historical price for splits: for a price on date D, find the first split whose `execution_date` is after date D and multiply the unadjusted price by the `historical_adjustment_factor`.',
          }),
        ),
        id: t.Optional(t.String({ description: 'Unique identifier for each stock split event' })),
        split_from: t.Optional(
          t.Number({
            format: 'double',
            description: 'Denominator of the split ratio (old shares)',
          }),
        ),
        split_to: t.Optional(
          t.Number({ format: 'double', description: 'Numerator of the split ratio (new shares)' }),
        ),
        ticker: t.Optional(
          t.String({ description: 'Stock symbol for the company that executed the split' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_v1_splitsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_stocks_vX_floatQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    free_float_percent: t.Optional(t.Number({ format: 'double' })),
    'free_float_percent.gt': t.Optional(t.Number({ format: 'double' })),
    'free_float_percent.gte': t.Optional(t.Number({ format: 'double' })),
    'free_float_percent.lt': t.Optional(t.Number({ format: 'double' })),
    'free_float_percent.lte': t.Optional(t.Number({ format: 'double' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'ticker.asc' })),
  }),
  get_stocks_vX_floatResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        effective_date: t.Optional(
          t.Date({ description: 'The effective date of the free float measurement.' }),
        ),
        free_float: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              "Number of shares freely tradable in the market. Free float shares represent the portion of a company's outstanding shares that is freely tradable in the market, excluding any holdings considered strategic, controlling, or long term. This excludes insiders, directors, founders, 5 percent plus shareholders, cross holdings, government stakes except pensions, restricted or locked up shares, employee plans, and any entities with board influence, leaving only shares that are genuinely available for public trading.",
          }),
        ),
        free_float_percent: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Percentage of total shares outstanding that are available for public trading, rounded to two decimal places.',
          }),
        ),
        ticker: t.Optional(t.String({ description: 'The primary ticker symbol for the stock.' })),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_stocks_vX_floatResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type StocksModel = { [k in keyof typeof StocksModel]: UnwrapSchema<(typeof StocksModel)[k]> }
