import { t, type UnwrapSchema } from 'elysia'

export const BenzingaModel = {
  getBenzingaV1AnalystInsightsQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    last_updated: t.Optional(t.String()),
    'last_updated.gt': t.Optional(t.String()),
    'last_updated.gte': t.Optional(t.String()),
    'last_updated.lt': t.Optional(t.String()),
    'last_updated.lte': t.Optional(t.String()),
    firm: t.Optional(t.String()),
    'firm.any_of': t.Optional(t.String()),
    'firm.gt': t.Optional(t.String()),
    'firm.gte': t.Optional(t.String()),
    'firm.lt': t.Optional(t.String()),
    'firm.lte': t.Optional(t.String()),
    rating_action: t.Optional(t.String()),
    'rating_action.any_of': t.Optional(t.String()),
    'rating_action.gt': t.Optional(t.String()),
    'rating_action.gte': t.Optional(t.String()),
    'rating_action.lt': t.Optional(t.String()),
    'rating_action.lte': t.Optional(t.String()),
    benzinga_firm_id: t.Optional(t.String()),
    'benzinga_firm_id.any_of': t.Optional(t.String()),
    'benzinga_firm_id.gt': t.Optional(t.String()),
    'benzinga_firm_id.gte': t.Optional(t.String()),
    'benzinga_firm_id.lt': t.Optional(t.String()),
    'benzinga_firm_id.lte': t.Optional(t.String()),
    benzinga_rating_id: t.Optional(t.String()),
    'benzinga_rating_id.any_of': t.Optional(t.String()),
    'benzinga_rating_id.gt': t.Optional(t.String()),
    'benzinga_rating_id.gte': t.Optional(t.String()),
    'benzinga_rating_id.lt': t.Optional(t.String()),
    'benzinga_rating_id.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'last_updated.desc' })),
  }),
  getBenzingaV1AnalystInsightsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        benzinga_firm_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for the firm record.' }),
        ),
        benzinga_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for this record.' }),
        ),
        benzinga_rating_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for the rating record.' }),
        ),
        company_name: t.Optional(t.String({ description: 'The name of the company being rated.' })),
        date: t.Optional(
          t.String({
            description: 'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
          }),
        ),
        firm: t.Optional(
          t.String({
            description: 'The name of the research firm or investment bank issuing the rating.',
          }),
        ),
        insight: t.Optional(
          t.String({
            description:
              'Narrative commentary or reasoning provided by the analyst or firm to explain the rating or price target.',
          }),
        ),
        last_updated: t.Optional(
          t.Date({
            description:
              'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
          }),
        ),
        price_target: t.Optional(
          t.Number({
            format: 'double',
            description: 'The current price target set by the analyst.',
          }),
        ),
        rating: t.Optional(t.String({ description: 'The current rating set by the analyst.' })),
        rating_action: t.Optional(
          t.String({
            description:
              "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
          }),
        ),
        ticker: t.Optional(
          t.String({ description: 'The stock symbol of the company being rated.' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getBenzingaV1AnalystInsightsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_analystsQuery: t.Object({
    benzinga_id: t.Optional(t.String()),
    'benzinga_id.any_of': t.Optional(t.String()),
    'benzinga_id.gt': t.Optional(t.String()),
    'benzinga_id.gte': t.Optional(t.String()),
    'benzinga_id.lt': t.Optional(t.String()),
    'benzinga_id.lte': t.Optional(t.String()),
    benzinga_firm_id: t.Optional(t.String()),
    'benzinga_firm_id.any_of': t.Optional(t.String()),
    'benzinga_firm_id.gt': t.Optional(t.String()),
    'benzinga_firm_id.gte': t.Optional(t.String()),
    'benzinga_firm_id.lt': t.Optional(t.String()),
    'benzinga_firm_id.lte': t.Optional(t.String()),
    firm_name: t.Optional(t.String()),
    'firm_name.any_of': t.Optional(t.String()),
    'firm_name.gt': t.Optional(t.String()),
    'firm_name.gte': t.Optional(t.String()),
    'firm_name.lt': t.Optional(t.String()),
    'firm_name.lte': t.Optional(t.String()),
    full_name: t.Optional(t.String()),
    'full_name.any_of': t.Optional(t.String()),
    'full_name.gt': t.Optional(t.String()),
    'full_name.gte': t.Optional(t.String()),
    'full_name.lt': t.Optional(t.String()),
    'full_name.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'full_name.asc' })),
  }),
  get_benzinga_v1_analystsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        benzinga_firm_id: t.Optional(
          t.String({
            description:
              'The unique identifier assigned by Benzinga to the research firm or investment bank.',
          }),
        ),
        benzinga_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for this record.' }),
        ),
        firm_name: t.Optional(
          t.String({
            description: 'The name of the research firm or investment bank issuing the ratings.',
          }),
        ),
        full_name: t.Optional(
          t.String({ description: 'The full name of the analyst associated with the ratings.' }),
        ),
        last_updated: t.Optional(
          t.String({
            description:
              'The timestamp (formatted as an ISO 8601 timestamp) when the analyst record was last updated in the system.',
          }),
        ),
        overall_avg_return: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The average percent price difference per rating since the date of recommendation.',
          }),
        ),
        overall_avg_return_percentile: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The analyst's percentile rank based on average return, relative to other analysts.",
          }),
        ),
        overall_success_rate: t.Optional(
          t.Number({
            format: 'double',
            description: 'The percentage of gain/loss ratings that resulted in a gain overall.',
          }),
        ),
        smart_score: t.Optional(
          t.Number({
            format: 'double',
            description:
              'A weighted average of the total_ratings_percentile, overall_avg_return_percentile, and overall_success_rate.',
          }),
        ),
        total_ratings: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The total number of ratings issued by the analyst included in the performance calculation.',
          }),
        ),
        total_ratings_percentile: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The analyst's percentile rank based on the total number of ratings issued, relative to other analysts.",
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_analystsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getBenzingaV1BullsBearsSayQuery: t.Object({
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    benzinga_id: t.Optional(t.String()),
    'benzinga_id.any_of': t.Optional(t.String()),
    'benzinga_id.gt': t.Optional(t.String()),
    'benzinga_id.gte': t.Optional(t.String()),
    'benzinga_id.lt': t.Optional(t.String()),
    'benzinga_id.lte': t.Optional(t.String()),
    last_updated: t.Optional(t.String()),
    'last_updated.gt': t.Optional(t.String()),
    'last_updated.gte': t.Optional(t.String()),
    'last_updated.lt': t.Optional(t.String()),
    'last_updated.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 5000, default: 100 })),
    sort: t.Optional(t.String({ default: 'ticker.desc' })),
  }),
  getBenzingaV1BullsBearsSayResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        bear_case: t.Optional(
          t.String({
            description:
              'A concise summary of the bearish investment thesis, highlighting potential risks, challenges, and reasons why the stock could decline in value.',
          }),
        ),
        benzinga_id: t.Optional(
          t.String({
            description: 'The unique identifier used by Benzinga for this bull/bear case record.',
          }),
        ),
        bull_case: t.Optional(
          t.String({
            description:
              'A concise summary of the bullish investment thesis, highlighting positive aspects, growth opportunities, and reasons why the stock could appreciate in value.',
          }),
        ),
        last_updated: t.Optional(
          t.Date({
            description:
              'The timestamp (formatted as an ISO 8601 timestamp) when the bull/bear case was last updated in the system.',
          }),
        ),
        ticker: t.Optional(
          t.String({
            description:
              'The stock ticker symbol for the company associated with the bull and bear case summaries.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getBenzingaV1BullsBearsSayResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  getBenzingaV1ConsensusRatingsTickerParams: t.Object({ ticker: t.String() }),
  getBenzingaV1ConsensusRatingsTickerQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
  }),
  getBenzingaV1ConsensusRatingsTickerResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        buy_ratings: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "The count of 'Buy' ratings from contributing analysts.",
        }),
        consensus_price_target: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The average price target across all analysts, rounded to 2 decimal places.',
          }),
        ),
        consensus_rating: t.Optional(
          t.String({
            description:
              "The overall rating category determined by the average consensus weight. Possible values: 'strong_buy', 'buy', 'hold', 'sell', 'strong_sell'.",
          }),
        ),
        consensus_rating_value: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The numerical average of all consensus weights, rounded to 2 decimal places. Scale ranges from 1 (Strong Sell) to 5 (Strong Buy).',
          }),
        ),
        high_price_target: t.Optional(
          t.Number({
            format: 'double',
            description: 'The highest price target among all contributing analysts.',
          }),
        ),
        hold_ratings: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "The count of 'Hold' ratings from contributing analysts.",
        }),
        low_price_target: t.Optional(
          t.Number({
            format: 'double',
            description: 'The lowest price target among all contributing analysts.',
          }),
        ),
        price_target_contributors: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of unique analysts contributing price targets.',
        }),
        ratings_contributors: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The number of unique analysts contributing to the overall ratings consensus.',
        }),
        sell_ratings: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "The count of 'Sell' ratings from contributing analysts.",
        }),
        strong_buy_ratings: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "The count of 'Strong Buy' ratings from contributing analysts.",
        }),
        strong_sell_ratings: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "The count of 'Strong Sell' ratings from contributing analysts.",
        }),
        ticker: t.Optional(t.String({ description: 'The requested ticker.' })),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getBenzingaV1ConsensusRatingsTickerResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_earningsQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    importance: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.any_of': t.Optional(t.String()),
    'importance.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    last_updated: t.Optional(t.String()),
    'last_updated.any_of': t.Optional(t.String()),
    'last_updated.gt': t.Optional(t.String()),
    'last_updated.gte': t.Optional(t.String()),
    'last_updated.lt': t.Optional(t.String()),
    'last_updated.lte': t.Optional(t.String()),
    date_status: t.Optional(t.String()),
    'date_status.any_of': t.Optional(t.String()),
    'date_status.gt': t.Optional(t.String()),
    'date_status.gte': t.Optional(t.String()),
    'date_status.lt': t.Optional(t.String()),
    'date_status.lte': t.Optional(t.String()),
    eps_surprise_percent: t.Optional(t.Number({ format: 'double' })),
    'eps_surprise_percent.any_of': t.Optional(t.String()),
    'eps_surprise_percent.gt': t.Optional(t.Number({ format: 'double' })),
    'eps_surprise_percent.gte': t.Optional(t.Number({ format: 'double' })),
    'eps_surprise_percent.lt': t.Optional(t.Number({ format: 'double' })),
    'eps_surprise_percent.lte': t.Optional(t.Number({ format: 'double' })),
    revenue_surprise_percent: t.Optional(t.Number({ format: 'double' })),
    'revenue_surprise_percent.any_of': t.Optional(t.String()),
    'revenue_surprise_percent.gt': t.Optional(t.Number({ format: 'double' })),
    'revenue_surprise_percent.gte': t.Optional(t.Number({ format: 'double' })),
    'revenue_surprise_percent.lt': t.Optional(t.Number({ format: 'double' })),
    'revenue_surprise_percent.lte': t.Optional(t.Number({ format: 'double' })),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.any_of': t.Optional(t.String()),
    'fiscal_year.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fiscal_period: t.Optional(t.String()),
    'fiscal_period.any_of': t.Optional(t.String()),
    'fiscal_period.gt': t.Optional(t.String()),
    'fiscal_period.gte': t.Optional(t.String()),
    'fiscal_period.lt': t.Optional(t.String()),
    'fiscal_period.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'last_updated.desc' })),
  }),
  get_benzinga_v1_earningsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        actual_eps: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The actual earnings per share (EPS) reported by the company for the given period.',
          }),
        ),
        actual_revenue: t.Optional(
          t.Number({
            format: 'double',
            description: 'The actual revenue reported by the company for the given fiscal period.',
          }),
        ),
        benzinga_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for this record.' }),
        ),
        company_name: t.Optional(
          t.String({ description: 'The name of the company releasing earnings.' }),
        ),
        currency: t.Optional(
          t.String({
            description:
              'The ISO 4217 currency code indicating the denomination in which the figures are reported.',
          }),
        ),
        date: t.Optional(
          t.String({
            description:
              'The calendar date (formatted as YYYY-MM-DD) when the earnings are scheduled or were reported.',
          }),
        ),
        date_status: t.Optional(
          t.String({
            description:
              'Indicates whether the date of the earnings report has been confirmed. Possible values include: projected, confirmed.',
          }),
        ),
        eps_method: t.Optional(
          t.String({
            description:
              'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
          }),
        ),
        eps_surprise: t.Optional(
          t.Number({
            format: 'double',
            description: 'The difference between the actual and estimated EPS.',
          }),
        ),
        eps_surprise_percent: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The EPS surprise relative to the estimate, as a decimal fraction (0.75 = 75%), calculated as eps_surprise divided by the absolute value of estimated_eps. Positive is a beat and negative a miss, even when the estimate is negative. When the estimate is 0 the value is 1 or -1, and estimates near 0 give very large values.',
          }),
        ),
        estimated_eps: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The analyst consensus estimate for earnings per share (EPS) for the given period.',
          }),
        ),
        estimated_revenue: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The analyst consensus estimate for the company's revenue in the given period.",
          }),
        ),
        fiscal_period: t.Optional(
          t.String({
            description:
              'The fiscal period for which the earnings are reported. Examples include: Q1, Q2, H1, FY.',
          }),
        ),
        fiscal_year: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The fiscal year in which the earnings period falls.',
          }),
        ),
        importance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
          }),
        ),
        last_updated: t.Optional(
          t.Date({
            description:
              'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
          }),
        ),
        notes: t.Optional(
          t.String({
            description:
              'Additional context, commentary, or clarifying notes related to the earnings event.',
          }),
        ),
        previous_eps: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The company's reported earnings per share (EPS) for the previous comparable period.",
          }),
        ),
        previous_revenue: t.Optional(
          t.Number({
            format: 'double',
            description: "The company's revenue for the previous comparable fiscal period.",
          }),
        ),
        revenue_method: t.Optional(
          t.String({
            description:
              'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), adj (adjusted, non-GAAP figures that exclude certain items like one-time charges or divestitures), and rental (revenue specifically derived from rental operations, typically used by REITs, leasing companies, or businesses with a rental-based model).',
          }),
        ),
        revenue_surprise: t.Optional(
          t.Number({
            format: 'double',
            description: 'The difference between the actual and estimated revenue.',
          }),
        ),
        revenue_surprise_percent: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The revenue surprise relative to the estimate, as a decimal fraction (0.126 = 12.6%), calculated as revenue_surprise divided by the absolute value of estimated_revenue. Positive is a beat and negative a miss.',
          }),
        ),
        ticker: t.Optional(
          t.String({ description: 'The stock symbol of the company reporting earnings.' }),
        ),
        time: t.Optional(
          t.String({
            description:
              'The time (formatted as 24-hour HH:MM:SS EST) when the earnings are scheduled or were reported.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_earningsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_firmsQuery: t.Object({
    benzinga_id: t.Optional(t.String()),
    'benzinga_id.any_of': t.Optional(t.String()),
    'benzinga_id.gt': t.Optional(t.String()),
    'benzinga_id.gte': t.Optional(t.String()),
    'benzinga_id.lt': t.Optional(t.String()),
    'benzinga_id.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'name.asc' })),
  }),
  get_benzinga_v1_firmsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        benzinga_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for this record.' }),
        ),
        currency: t.Optional(
          t.String({
            description:
              'Primary currency used by the financial firm, with some entries having null values.',
          }),
        ),
        last_updated: t.Optional(
          t.String({
            description:
              "Timestamp indicating when the firm's information was last modified or verified in the database.",
          }),
        ),
        name: t.Optional(
          t.String({
            description: 'The name of a research firm or investment bank which issues ratings.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_firmsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_guidanceQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    positioning: t.Optional(t.String()),
    'positioning.any_of': t.Optional(t.String()),
    'positioning.gt': t.Optional(t.String()),
    'positioning.gte': t.Optional(t.String()),
    'positioning.lt': t.Optional(t.String()),
    'positioning.lte': t.Optional(t.String()),
    importance: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.any_of': t.Optional(t.String()),
    'importance.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    last_updated: t.Optional(t.String()),
    'last_updated.any_of': t.Optional(t.String()),
    'last_updated.gt': t.Optional(t.String()),
    'last_updated.gte': t.Optional(t.String()),
    'last_updated.lt': t.Optional(t.String()),
    'last_updated.lte': t.Optional(t.String()),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.any_of': t.Optional(t.String()),
    'fiscal_year.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'fiscal_year.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fiscal_period: t.Optional(t.String()),
    'fiscal_period.any_of': t.Optional(t.String()),
    'fiscal_period.gt': t.Optional(t.String()),
    'fiscal_period.gte': t.Optional(t.String()),
    'fiscal_period.lt': t.Optional(t.String()),
    'fiscal_period.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.desc' })),
  }),
  get_benzinga_v1_guidanceResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        benzinga_id: t.Optional(
          t.String({
            description: 'A unique identifier assigned by Benzinga to the guidance record.',
          }),
        ),
        company_name: t.Optional(
          t.String({ description: 'The name of the company issuing guidance.' }),
        ),
        currency: t.Optional(
          t.String({
            description:
              'The ISO 4217 code representing the currency in which the company issued its guidance figures.',
          }),
        ),
        date: t.Optional(
          t.String({
            description:
              'The calendar date (formatted as YYYY-MM-DD) when the guidance was issued.',
          }),
        ),
        eps_method: t.Optional(
          t.String({
            description:
              'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
          }),
        ),
        estimated_eps_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The analyst consensus EPS estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
          }),
        ),
        estimated_revenue_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              "The analyst consensus revenue estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
          }),
        ),
        fiscal_period: t.Optional(
          t.String({
            description:
              'The fiscal quarter to which the guidance applies, such as Q1, Q2, Q3, or Q4.',
          }),
        ),
        fiscal_year: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The fiscal year corresponding to the period for which the guidance is issued.',
          }),
        ),
        importance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
          }),
        ),
        last_updated: t.Optional(
          t.Date({
            description:
              'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
          }),
        ),
        max_eps_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The highest EPS value the company expects for the fiscal period if a range was provided.',
          }),
        ),
        max_revenue_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The highest revenue figure the company expects for the fiscal period if a range was provided.',
          }),
        ),
        min_eps_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The lowest EPS value the company expects for the fiscal period if a range was provided.',
          }),
        ),
        min_revenue_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The lowest revenue figure the company expects for the fiscal period if a range was provided.',
          }),
        ),
        notes: t.Optional(
          t.String({
            description:
              'Additional descriptive text or commentary provided about the guidance record.',
          }),
        ),
        positioning: t.Optional(
          t.String({
            description:
              "Indicates how a particular guidance value is presented relative to other figures disclosed by the company. Possible values are 'primary' (the emphasized figure) and 'secondary' (a supporting or alternate figure)",
          }),
        ),
        previous_max_eps_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The highest EPS value issued in a previous guidance record for the same fiscal period.',
          }),
        ),
        previous_max_revenue_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The highest revenue value issued in a previous guidance record for the same fiscal period.',
          }),
        ),
        previous_min_eps_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The lowest EPS value issued in a previous guidance record for the same fiscal period.',
          }),
        ),
        previous_min_revenue_guidance: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The lowest revenue value issued in a previous guidance record for the same fiscal period.',
          }),
        ),
        release_type: t.Optional(
          t.String({
            description:
              "Indicates whether the guidance was issued as part of a scheduled earnings release ('official') or as an unscheduled update ('preliminary').",
          }),
        ),
        revenue_method: t.Optional(
          t.String({
            description:
              'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles) and adj (adjusted, non-GAAP).',
          }),
        ),
        ticker: t.Optional(
          t.String({ description: 'The stock symbol of the company issuing guidance.' }),
        ),
        time: t.Optional(
          t.String({
            description: 'The time of day the guidance was announced, in HH:mm:ss format.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_guidanceResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_ratingsQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    importance: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'importance.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    last_updated: t.Optional(t.String()),
    'last_updated.gt': t.Optional(t.String()),
    'last_updated.gte': t.Optional(t.String()),
    'last_updated.lt': t.Optional(t.String()),
    'last_updated.lte': t.Optional(t.String()),
    rating_action: t.Optional(t.String()),
    'rating_action.any_of': t.Optional(t.String()),
    'rating_action.gt': t.Optional(t.String()),
    'rating_action.gte': t.Optional(t.String()),
    'rating_action.lt': t.Optional(t.String()),
    'rating_action.lte': t.Optional(t.String()),
    price_target_action: t.Optional(t.String()),
    'price_target_action.any_of': t.Optional(t.String()),
    'price_target_action.gt': t.Optional(t.String()),
    'price_target_action.gte': t.Optional(t.String()),
    'price_target_action.lt': t.Optional(t.String()),
    'price_target_action.lte': t.Optional(t.String()),
    benzinga_id: t.Optional(t.String()),
    'benzinga_id.any_of': t.Optional(t.String()),
    'benzinga_id.gt': t.Optional(t.String()),
    'benzinga_id.gte': t.Optional(t.String()),
    'benzinga_id.lt': t.Optional(t.String()),
    'benzinga_id.lte': t.Optional(t.String()),
    benzinga_analyst_id: t.Optional(t.String()),
    'benzinga_analyst_id.any_of': t.Optional(t.String()),
    'benzinga_analyst_id.gt': t.Optional(t.String()),
    'benzinga_analyst_id.gte': t.Optional(t.String()),
    'benzinga_analyst_id.lt': t.Optional(t.String()),
    'benzinga_analyst_id.lte': t.Optional(t.String()),
    benzinga_firm_id: t.Optional(t.String()),
    'benzinga_firm_id.any_of': t.Optional(t.String()),
    'benzinga_firm_id.gt': t.Optional(t.String()),
    'benzinga_firm_id.gte': t.Optional(t.String()),
    'benzinga_firm_id.lt': t.Optional(t.String()),
    'benzinga_firm_id.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'last_updated.desc' })),
  }),
  get_benzinga_v1_ratingsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        adjusted_price_target: t.Optional(
          t.Number({
            format: 'double',
            description: 'The current price target adjusted for stock splits and dividends.',
          }),
        ),
        analyst: t.Optional(
          t.String({ description: 'The name of the individual analyst who issued the rating.' }),
        ),
        benzinga_analyst_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for this analyst.' }),
        ),
        benzinga_calendar_url: t.Optional(
          t.String({ description: 'A link to the Benzinga calendar page for this ticker' }),
        ),
        benzinga_firm_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for this firm.' }),
        ),
        benzinga_id: t.Optional(
          t.String({ description: 'The identifier used by Benzinga for this record.' }),
        ),
        benzinga_news_url: t.Optional(
          t.String({ description: 'A link to the Benzinga articles page for this ticker' }),
        ),
        company_name: t.Optional(t.String({ description: 'The name of the company being rated.' })),
        currency: t.Optional(
          t.String({
            description: 'The ISO 4217 currency code in which the price target is denominated.',
          }),
        ),
        date: t.Optional(
          t.String({
            description: 'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
          }),
        ),
        firm: t.Optional(
          t.String({
            description: 'The name of the research firm or investment bank issuing the rating.',
          }),
        ),
        importance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'A subjective indicator of the importance of the earnings event, on a scale from 0 (lowest) to 5 (highest).',
          }),
        ),
        last_updated: t.Optional(
          t.Date({
            description:
              'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
          }),
        ),
        notes: t.Optional(t.String({ description: 'Additional context or commentary.' })),
        previous_adjusted_price_target: t.Optional(
          t.Number({
            format: 'double',
            description: 'The previous price target adjusted for stock splits and dividends.',
          }),
        ),
        previous_price_target: t.Optional(
          t.Number({
            format: 'double',
            description: 'The previous price target set by the analyst.',
          }),
        ),
        previous_rating: t.Optional(
          t.String({ description: 'The previous rating set by the analyst.' }),
        ),
        price_percent_change: t.Optional(
          t.Number({
            format: 'double',
            description:
              'The percentage change in price target if price target and previous price target exists',
          }),
        ),
        price_target: t.Optional(
          t.Number({
            format: 'double',
            description: 'The current price target set by the analyst.',
          }),
        ),
        price_target_action: t.Optional(
          t.String({
            description:
              'The description of the directional change in price target. Possible values include: raises, lowers, maintains, announces, sets.',
          }),
        ),
        rating: t.Optional(t.String({ description: 'The current rating set by the analyst.' })),
        rating_action: t.Optional(
          t.String({
            description:
              "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
          }),
        ),
        ticker: t.Optional(
          t.String({ description: 'The stock symbol of the company being rated.' }),
        ),
        time: t.Optional(
          t.String({
            description: 'The time (formatted as 24-hour HH:MM:SS UTC) when the rating was issued.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_benzinga_v1_ratingsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
  get_benzinga_v2_newsQuery: t.Object({
    published: t.Optional(t.String()),
    'published.gt': t.Optional(t.String()),
    'published.gte': t.Optional(t.String()),
    'published.lt': t.Optional(t.String()),
    'published.lte': t.Optional(t.String()),
    channels: t.Optional(t.String()),
    'channels.all_of': t.Optional(t.String()),
    'channels.any_of': t.Optional(t.String()),
    tags: t.Optional(t.String()),
    'tags.all_of': t.Optional(t.String()),
    'tags.any_of': t.Optional(t.String()),
    author: t.Optional(t.String()),
    'author.any_of': t.Optional(t.String()),
    'author.gt': t.Optional(t.String()),
    'author.gte': t.Optional(t.String()),
    'author.lt': t.Optional(t.String()),
    'author.lte': t.Optional(t.String()),
    stocks: t.Optional(t.String()),
    'stocks.all_of': t.Optional(t.String()),
    'stocks.any_of': t.Optional(t.String()),
    tickers: t.Optional(t.String()),
    'tickers.all_of': t.Optional(t.String()),
    'tickers.any_of': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'published.desc' })),
  }),
  get_benzinga_v2_newsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        author: t.String({
          description: 'The name of the journalist or entity that authored the news article.',
        }),
        benzinga_id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The identifier used by Benzinga for this record.',
        }),
        body: t.Optional(t.String({ description: 'The full text content of the news article.' })),
        channels: t.Optional(
          t.Array(t.String(), {
            description:
              "A list of categories or topics that the article belongs to (e.g., 'News', 'Price Target').",
          }),
        ),
        images: t.Optional(
          t.Array(t.String(), { description: 'A list of images associated with the article.' }),
        ),
        last_updated: t.Date({
          description:
            'The timestamp (formatted as an ISO 8601 timestamp) when the news article was last updated in the system.',
        }),
        published: t.Date({
          description:
            'The timestamp (formatted as an ISO 8601 timestamp) when the news article was originally published.',
        }),
        tags: t.Optional(
          t.Array(t.String(), {
            description: 'A list of tags that describe the themes or content of the article.',
          }),
        ),
        teaser: t.Optional(
          t.String({ description: "A short summary or lead-in to the news article's content." }),
        ),
        tickers: t.Optional(
          t.Array(t.String(), {
            description: 'A list of stock or crypto tickers mentioned in the article.',
          }),
        ),
        title: t.String({ description: 'The headline of the news article.' }),
        url: t.String({ description: 'The direct link to the source of the news article.' }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_benzinga_v2_newsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type BenzingaModel = {
  [k in keyof typeof BenzingaModel]: UnwrapSchema<(typeof BenzingaModel)[k]>
}
