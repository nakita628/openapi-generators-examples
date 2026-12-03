import { t, type UnwrapSchema } from 'elysia'

export const OptionsModel = {
  getOptionsV1AdminMessagesQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    exchange: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 1000 })),
    sort: t.Optional(t.String({ default: 'timestamp.asc' })),
  }),
  getOptionsV1AdminMessagesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        exchange: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The exchange ID. See Exchanges mapping for details.',
        }),
        id: t.String({
          description:
            'The unique identifier for this admin message, composed of the SIP timestamp and the sequence number.',
        }),
        message: t.String({
          description: 'The administrative message text as distributed by OPRA.',
        }),
        retransmission: t.Optional(
          t.Boolean({ description: 'True if this record was retransmitted. Omitted when false.' }),
        ),
        sequence_number: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The sequence number represents the sequence in which admin events happened. These are increasing and unique, but will not always be sequential.',
        }),
        timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The SIP timestamp in Unix nanoseconds.',
        }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getOptionsV1AdminMessagesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_options_v1_analyticsQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    underlying_ticker: t.Optional(t.String()),
    'underlying_ticker.any_of': t.Optional(t.String()),
    expiration_date: t.Optional(t.String()),
    contract_type: t.Optional(t.UnionEnum(['call', 'put'], { default: undefined })),
    'contract_type.any_of': t.Optional(t.UnionEnum(['call', 'put'], { default: undefined })),
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 1000 })),
    sort: t.Optional(t.String({ default: 'date.desc' })),
  }),
  get_options_v1_analyticsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        ask: t.Optional(
          t.Number({ format: 'double', description: 'NBBO ask 15 minutes before the close' }),
        ),
        bid: t.Optional(
          t.Number({ format: 'double', description: 'NBBO bid 15 minutes before the close' }),
        ),
        contract_type: t.String({ description: 'call or put' }),
        date: t.Date({ description: 'The trading date the values reflect' }),
        delta: t.Optional(
          t.Number({
            format: 'double',
            description: 'Change in option price per $1 move in the underlying',
          }),
        ),
        dividend_yield: t.Number({
          format: 'double',
          description:
            'The most recent regular dividend by ex-date times its yearly frequency, divided by underlying_price, as a decimal. 0 if none',
        }),
        exercise_style: t.String({ description: 'american or european' }),
        expiration_date: t.Date({ description: 'Contract expiration date' }),
        gamma: t.Optional(
          t.Number({
            format: 'double',
            description: 'Change in delta per $1 move in the underlying',
          }),
        ),
        implied_volatility: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Annualized implied volatility solved against option_price, as a decimal (0.48 means 48%). Null when the solver cannot produce a value',
          }),
        ),
        model: t.String({ description: 'Pricing model: binomial' }),
        open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              "Open interest as published the morning of date, for the prior trading day's close",
          }),
        ),
        option_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The option price the solver used: the NBBO midpoint 15 minutes before the close',
          }),
        ),
        quote_timestamp: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Nanosecond timestamp of the NBBO used',
          }),
        ),
        rho: t.Optional(
          t.Number({
            format: 'double',
            description: 'Change in option price per 1 percentage point move in the risk-free rate',
          }),
        ),
        risk_free_rate: t.Optional(
          t.Number({
            format: 'double',
            description:
              "Annualized Treasury yield at the option's maturity, interpolated on the curve published before date, as a decimal",
          }),
        ),
        root: t.Optional(t.String({ description: 'Option root symbol' })),
        strike_price: t.Number({ format: 'double', description: 'Contract strike price' }),
        theta: t.Optional(
          t.Number({ format: 'double', description: 'Change in option price per calendar day' }),
        ),
        ticker: t.String({
          description: 'Options contract ticker in Massive format (e.g. O:AMD261121C00220000)',
        }),
        underlying_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Underlying price used by the solver: the last SIP trade, or the last published index value, at or before 15 minutes before the close',
          }),
        ),
        underlying_ticker: t.Optional(t.String({ description: 'Underlying symbol' })),
        underlying_timestamp: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Nanosecond timestamp of the underlying price used',
          }),
        ),
        vega: t.Optional(
          t.Number({
            format: 'double',
            description: 'Change in option price per 1 point move in implied volatility',
          }),
        ),
        volume: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Contracts traded on date',
        }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_options_v1_analyticsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_options_v1_analytics_expirationQuery: t.Object({
    underlying_ticker: t.Optional(t.String()),
    'underlying_ticker.any_of': t.Optional(t.String()),
    expiration_date: t.Optional(t.String()),
    'expiration_date.gt': t.Optional(t.String()),
    'expiration_date.gte': t.Optional(t.String()),
    'expiration_date.lt': t.Optional(t.String()),
    'expiration_date.lte': t.Optional(t.String()),
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.desc' })),
  }),
  get_options_v1_analytics_expirationResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        date: t.Date({
          description:
            "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
        }),
        delta_exposure: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
          }),
        ),
        excluded_open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
          }),
        ),
        expiration_date: t.Optional(
          t.Date({
            description: 'The expiration date of the contracts (formatted as YYYY-MM-DD).',
          }),
        ),
        gamma_exposure: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
          }),
        ),
        gamma_exposure_calls: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
          }),
        ),
        gamma_exposure_puts: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
          }),
        ),
        max_pain: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The strike price at which the open contracts of this expiration date have the smallest total value if the underlying asset settles there. Every strike price of the expiration date is a candidate. If strike prices tie, the lower one. Null if the expiration date has no open interest.',
          }),
        ),
        open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_calls: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_puts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_with_greeks: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
          }),
        ),
        underlying_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract of the expiration date has Greeks.',
          }),
        ),
        underlying_ticker: t.Optional(
          t.String({
            description:
              'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_options_v1_analytics_expirationResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_options_v1_analytics_strikeQuery: t.Object({
    underlying_ticker: t.Optional(t.String()),
    'underlying_ticker.any_of': t.Optional(t.String()),
    strike_price: t.Optional(t.Number({ format: 'double' })),
    'strike_price.gt': t.Optional(t.Number({ format: 'double' })),
    'strike_price.gte': t.Optional(t.Number({ format: 'double' })),
    'strike_price.lt': t.Optional(t.Number({ format: 'double' })),
    'strike_price.lte': t.Optional(t.Number({ format: 'double' })),
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 1000 })),
    sort: t.Optional(t.String({ default: 'date.desc' })),
  }),
  get_options_v1_analytics_strikeResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        date: t.Date({
          description:
            "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
        }),
        delta_exposure: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
          }),
        ),
        excluded_open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
          }),
        ),
        gamma_exposure: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
          }),
        ),
        gamma_exposure_calls: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
          }),
        ),
        gamma_exposure_puts: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
          }),
        ),
        open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_calls: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_puts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_with_greeks: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
          }),
        ),
        strike_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The strike price. The values sum the contracts of all expiration dates at this strike price.',
          }),
        ),
        underlying_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract at this strike price has Greeks.',
          }),
        ),
        underlying_ticker: t.Optional(
          t.String({
            description:
              'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_options_v1_analytics_strikeResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_options_v1_analytics_underlyingQuery: t.Object({
    underlying_ticker: t.Optional(t.String()),
    'underlying_ticker.any_of': t.Optional(t.String()),
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.desc' })),
  }),
  get_options_v1_analytics_underlyingResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        call_wall: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The strike price at or above underlying_price with the largest call gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no call contract at or above underlying_price has gamma exposure.',
          }),
        ),
        date: t.Date({
          description:
            "The trading date the values apply to (formatted as YYYY-MM-DD). Open interest is as published the morning of date, for the prior trading day's close. Greeks are from 15 minutes before the close on date.",
        }),
        delta_exposure: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Delta exposure in dollars: the sum of open interest x 100 x delta x underlying_price. Put deltas are negative. Null if no contract has Greeks.',
          }),
        ),
        excluded_open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Open interest of binary options and of the contracts that do not have a standard deliverable of 100 shares, for example contracts adjusted after a corporate action. These contracts are not in any other field.',
          }),
        ),
        gamma_exposure: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Net gamma exposure in dollars per 1% move of the underlying price: the sum of open interest x 100 x gamma x underlying_price² x 0.01, with calls positive and puts negative. Null if no contract has Greeks.',
          }),
        ),
        gamma_exposure_calls: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Gamma exposure of the call contracts (positive). Null if no call contract has Greeks.',
          }),
        ),
        gamma_exposure_puts: t.Optional(
          t.Number({
            format: 'double',
            description:
              'Gamma exposure of the put contracts (negative). Null if no put contract has Greeks.',
          }),
        ),
        gamma_flip: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The price where the running sum of net gamma exposure changes sign. The sum runs over the strike prices from the lowest up, and the price is interpolated linearly between the two adjacent strike prices. If the sum changes sign more than once, the crossing nearest underlying_price. Strike prices without gamma exposure are skipped. Null if the sum does not change sign.',
          }),
        ),
        open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_calls: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) call contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_puts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Total open interest of the standard (not binary) put contracts with a standard deliverable of 100 shares.',
          }),
        ),
        open_interest_with_greeks: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Open interest of the contracts that count in the exposure values: contracts with open interest above 0 and a gamma and a delta.',
          }),
        ),
        put_call_ratio: t.Optional(
          t.Number({
            format: 'double',
            description:
              'open_interest_puts divided by open_interest_calls. Null if there is no call open interest.',
          }),
        ),
        put_wall: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The strike price at or below underlying_price with the most negative put gamma exposure, summed over all expiration dates. If strike prices tie, the one nearest underlying_price. Null if no put contract at or below underlying_price has gamma exposure.',
          }),
        ),
        underlying_price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The underlying price used for the Greeks: the last SIP trade, or the last published index value, at or before 15 minutes before the close. Null if no contract has Greeks.',
          }),
        ),
        underlying_ticker: t.Optional(
          t.String({
            description:
              'The ticker of the underlying asset (e.g., AAPL). The values cover every root on the underlying asset.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_options_v1_analytics_underlyingResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_options_v1_exchangesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  get_options_v1_exchangesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        acronym: t.Optional(
          t.String({
            description:
              "Exchange acronym or short name (e.g., 'ISE', 'GEMX') - may be null for some venues.",
          }),
        ),
        id: t.String({
          description: 'Numeric identifier for the options trading venue or exchange.',
        }),
        locale: t.String({ description: 'Geographic location code.' }),
        mic: t.Optional(
          t.String({
            description:
              'Market Identifier Code (MIC) - ISO 10383 standard four-character code identifying the specific options market.',
          }),
        ),
        name: t.String({
          description: 'Full official name of the options exchange or trading venue.',
        }),
        operating_mic: t.Optional(
          t.String({
            description:
              'Operating Market Identifier Code - identifies the parent organization or operating entity.',
          }),
        ),
        participant_id: t.Optional(
          t.String({
            description:
              'Single-character participant identifier used in consolidator market data feeds and options trade reporting.',
          }),
        ),
        type: t.String({
          description:
            "Type of venue: 'exchange' for options exchanges, 'SIP' for Securities Information Processors like OPRA (Options Price Reporting Authority).",
        }),
        url: t.Optional(
          t.String({
            description: 'Official website URL of the organization operating the options exchange.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_options_v1_exchangesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getOptionsV1OpenInterestQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    root: t.Optional(t.String()),
    'root.any_of': t.Optional(t.String()),
    'root.gt': t.Optional(t.String()),
    'root.gte': t.Optional(t.String()),
    'root.lt': t.Optional(t.String()),
    'root.lte': t.Optional(t.String()),
    contract_type: t.Optional(t.UnionEnum(['call', 'put'], { default: undefined })),
    'contract_type.any_of': t.Optional(t.UnionEnum(['call', 'put'], { default: undefined })),
    expiration_date: t.Optional(t.String()),
    'expiration_date.gt': t.Optional(t.String()),
    'expiration_date.gte': t.Optional(t.String()),
    'expiration_date.lt': t.Optional(t.String()),
    'expiration_date.lte': t.Optional(t.String()),
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.desc' })),
  }),
  getOptionsV1OpenInterestResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        contract_type: t.Optional(
          t.String({ description: 'The contract type. Possible values: call, put.' }),
        ),
        date: t.Date({
          description: 'The trading date the open interest applies to (formatted as YYYY-MM-DD).',
        }),
        expiration_date: t.Optional(
          t.Date({ description: 'The date the contract expires (formatted as YYYY-MM-DD).' }),
        ),
        open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The number of outstanding contracts that have not been closed or exercised, as of the last open interest update of the day.',
          }),
        ),
        root: t.Optional(
          t.String({
            description:
              'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
          }),
        ),
        strike_price: t.Optional(
          t.Number({ format: 'double', description: 'The strike price of the contract.' }),
        ),
        ticker: t.String({
          description: 'The options ticker symbol (e.g., O:SPY260123C00687000).',
        }),
        underlying_ticker: t.Optional(
          t.String({
            description:
              "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getOptionsV1OpenInterestResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getOptionsV1OpenInterestUnderlyingQuery: t.Object({
    underlying_ticker: t.Optional(t.String()),
    'underlying_ticker.any_of': t.Optional(t.String()),
    'underlying_ticker.gt': t.Optional(t.String()),
    'underlying_ticker.gte': t.Optional(t.String()),
    'underlying_ticker.lt': t.Optional(t.String()),
    'underlying_ticker.lte': t.Optional(t.String()),
    date: t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.desc' })),
  }),
  getOptionsV1OpenInterestUnderlyingResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        date: t.Date({
          description: 'The trading date the open interest applies to (formatted as YYYY-MM-DD).',
        }),
        open_interest: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Total open interest across every contract on the underlying.',
          }),
        ),
        open_interest_calls: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "Total open interest across the underlying's call contracts.",
        }),
        open_interest_puts: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "Total open interest across the underlying's put contracts.",
        }),
        underlying_ticker: t.Optional(
          t.String({
            description:
              'The ticker of the underlying (e.g., SPX). Totals cover every root on the underlying, so weekly roots (SPXW) and roots adjusted after a corporate action (AMCR1) are included.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getOptionsV1OpenInterestUnderlyingResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getOptionsV1UnusualTradesQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    sip_timestamp: t.Optional(t.String()),
    'sip_timestamp.gt': t.Optional(t.String()),
    'sip_timestamp.gte': t.Optional(t.String()),
    'sip_timestamp.lt': t.Optional(t.String()),
    'sip_timestamp.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'sip_timestamp.desc' })),
  }),
  getOptionsV1UnusualTradesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        conditions: t.Optional(
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            description:
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
          }),
        ),
        exchange: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              'The exchange ID. See <a href="https://massive.com/docs/rest/options/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
          }),
        ),
        flags: t.Optional(
          t.Array(t.String(), {
            description:
              'The unusual-activity cases the trade meets, as a list. Values: block_premium (notional premium of $100,000 or more), block_size (1,000 contracts or more), iso (intermarket sweep, condition 219). A trade that meets several cases carries every matching flag.',
          }),
        ),
        price: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The price of the trade. This is the actual dollar value per whole contract of this trade.',
          }),
        ),
        root: t.Optional(
          t.String({
            description:
              'The OCC root symbol of the contract (e.g., SPXW). Differs from the underlying for weekly roots and for contracts adjusted after a corporate action (e.g., AMCR1).',
          }),
        ),
        sequence_number: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
        }),
        sip_timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
        }),
        size: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The size of a trade (also known as volume), in contracts.',
          }),
        ),
        ticker: t.String({
          description: 'The options ticker symbol (e.g., O:SPY260123C00687000).',
        }),
        underlying_ticker: t.Optional(
          t.String({
            description:
              "The ticker of the contract's underlying (e.g., SPX). Weekly and adjusted roots are folded in, so SPXW contracts report SPX and AMCR1 contracts report AMCR; see root to tell them apart.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getOptionsV1UnusualTradesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_options_v3_quotes_tickerParams: t.Object({ ticker: t.String() }),
  get_options_v3_quotes_tickerQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 1000 })),
    sort: t.Optional(t.String({ default: 'timestamp.desc' })),
  }),
  get_options_v3_quotes_tickerResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        ask_exchange: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The exchange ID reporting the ask side of the quote.',
        }),
        ask_price: t.Number({ format: 'double', description: 'The ask price.' }),
        ask_size: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The size available at the ask price.',
        }),
        bid_exchange: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The exchange ID reporting the bid side of the quote.',
        }),
        bid_price: t.Number({ format: 'double', description: 'The bid price.' }),
        bid_size: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The size available at the bid price.',
        }),
        sequence_number: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The sequence number represents the sequence in which quote events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
        }),
        sip_timestamp: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this quote from the exchange which produced it.',
          }),
        ),
        ticker: t.String({
          description: 'The options ticker symbol (e.g., O:SPY260123C00687000).',
        }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_options_v3_quotes_tickerResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_options_v3_trades_tickerParams: t.Object({ ticker: t.String() }),
  get_options_v3_trades_tickerQuery: t.Object({
    timestamp: t.Optional(t.String()),
    'timestamp.gt': t.Optional(t.String()),
    'timestamp.gte': t.Optional(t.String()),
    'timestamp.lt': t.Optional(t.String()),
    'timestamp.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 1000 })),
    sort: t.Optional(t.String({ default: 'timestamp.desc' })),
  }),
  get_options_v3_trades_tickerResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        conditions: t.Optional(
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            description:
              'A list of condition codes. See [Options Condition Codes](https://massive.com/docs/rest/options/market-operations/condition-codes) for what each code means.',
          }),
        ),
        exchange: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The exchange ID.',
        }),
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
            'The price of the trade. This is the actual dollar value per whole contract of this trade.',
        }),
        sequence_number: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The sequence number represents the sequence in which trade events happened. These are increasing and unique per ticker symbol, but will not always be sequential. Values reset after each trading session/day.',
          }),
        ),
        sip_timestamp: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this trade from the exchange which produced it.',
          }),
        ),
        size: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The size of a trade (also known as volume).',
        }),
        ticker: t.String({
          description: 'The options ticker symbol (e.g., O:SPY260123C00687000).',
        }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_options_v3_trades_tickerResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type OptionsModel = {
  [k in keyof typeof OptionsModel]: UnwrapSchema<(typeof OptionsModel)[k]>
}
