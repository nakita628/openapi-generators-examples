import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const benzingaRouter = t.router({
  getBenzingaV1AnalystInsights: t.procedure
    .input(
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'last_updated?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'firm?': 'string',
        'firm.any_of?': 'string',
        'firm.gt?': 'string',
        'firm.gte?': 'string',
        'firm.lt?': 'string',
        'firm.lte?': 'string',
        'rating_action?': 'string',
        'rating_action.any_of?': 'string',
        'rating_action.gt?': 'string',
        'rating_action.gte?': 'string',
        'rating_action.lt?': 'string',
        'rating_action.lte?': 'string',
        'benzinga_firm_id?': 'string',
        'benzinga_firm_id.any_of?': 'string',
        'benzinga_firm_id.gt?': 'string',
        'benzinga_firm_id.gte?': 'string',
        'benzinga_firm_id.lt?': 'string',
        'benzinga_firm_id.lte?': 'string',
        'benzinga_rating_id?': 'string',
        'benzinga_rating_id.any_of?': 'string',
        'benzinga_rating_id.gt?': 'string',
        'benzinga_rating_id.gte?': 'string',
        'benzinga_rating_id.lt?': 'string',
        'benzinga_rating_id.lte?': 'string',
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
            'benzinga_firm_id?': type('string').describe(
              'The identifier used by Benzinga for the firm record.',
            ),
            'benzinga_id?': type('string').describe(
              'The identifier used by Benzinga for this record.',
            ),
            'benzinga_rating_id?': type('string').describe(
              'The identifier used by Benzinga for the rating record.',
            ),
            'company_name?': type('string').describe('The name of the company being rated.'),
            'date?': type('string').describe(
              'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
            ),
            'firm?': type('string').describe(
              'The name of the research firm or investment bank issuing the rating.',
            ),
            'insight?': type('string').describe(
              'Narrative commentary or reasoning provided by the analyst or firm to explain the rating or price target.',
            ),
            'last_updated?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
            ),
            'price_target?': type('number').describe(
              'The current price target set by the analyst.',
            ),
            'rating?': type('string').describe('The current rating set by the analyst.'),
            'rating_action?': type('string').describe(
              "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
            ),
            'ticker?': type('string').describe('The stock symbol of the company being rated.'),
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
  getBenzingaV1Analysts: t.procedure
    .input(
      type({
        'benzinga_id?': 'string',
        'benzinga_id.any_of?': 'string',
        'benzinga_id.gt?': 'string',
        'benzinga_id.gte?': 'string',
        'benzinga_id.lt?': 'string',
        'benzinga_id.lte?': 'string',
        'benzinga_firm_id?': 'string',
        'benzinga_firm_id.any_of?': 'string',
        'benzinga_firm_id.gt?': 'string',
        'benzinga_firm_id.gte?': 'string',
        'benzinga_firm_id.lt?': 'string',
        'benzinga_firm_id.lte?': 'string',
        'firm_name?': 'string',
        'firm_name.any_of?': 'string',
        'firm_name.gt?': 'string',
        'firm_name.gte?': 'string',
        'firm_name.lt?': 'string',
        'firm_name.lte?': 'string',
        'full_name?': 'string',
        'full_name.any_of?': 'string',
        'full_name.gt?': 'string',
        'full_name.gte?': 'string',
        'full_name.lt?': 'string',
        'full_name.lte?': 'string',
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
            'benzinga_firm_id?': type('string').describe(
              'The unique identifier assigned by Benzinga to the research firm or investment bank.',
            ),
            'benzinga_id?': type('string').describe(
              'The identifier used by Benzinga for this record.',
            ),
            'firm_name?': type('string').describe(
              'The name of the research firm or investment bank issuing the ratings.',
            ),
            'full_name?': type('string').describe(
              'The full name of the analyst associated with the ratings.',
            ),
            'last_updated?': type('string').describe(
              'The timestamp (formatted as an ISO 8601 timestamp) when the analyst record was last updated in the system.',
            ),
            'overall_avg_return?': type('number').describe(
              'The average percent price difference per rating since the date of recommendation.',
            ),
            'overall_avg_return_percentile?': type('number').describe(
              "The analyst's percentile rank based on average return, relative to other analysts.",
            ),
            'overall_success_rate?': type('number').describe(
              'The percentage of gain/loss ratings that resulted in a gain overall.',
            ),
            'smart_score?': type('number').describe(
              'A weighted average of the total_ratings_percentile, overall_avg_return_percentile, and overall_success_rate.',
            ),
            'total_ratings?': type('number').describe(
              'The total number of ratings issued by the analyst included in the performance calculation.',
            ),
            'total_ratings_percentile?': type('number').describe(
              "The analyst's percentile rank based on the total number of ratings issued, relative to other analysts.",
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
  getBenzingaV1BullsBearsSay: t.procedure
    .input(
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'benzinga_id?': 'string',
        'benzinga_id.any_of?': 'string',
        'benzinga_id.gt?': 'string',
        'benzinga_id.gte?': 'string',
        'benzinga_id.lt?': 'string',
        'benzinga_id.lte?': 'string',
        'last_updated?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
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
            'bear_case?': type('string').describe(
              'A concise summary of the bearish investment thesis, highlighting potential risks, challenges, and reasons why the stock could decline in value.',
            ),
            'benzinga_id?': type('string').describe(
              'The unique identifier used by Benzinga for this bull/bear case record.',
            ),
            'bull_case?': type('string').describe(
              'A concise summary of the bullish investment thesis, highlighting positive aspects, growth opportunities, and reasons why the stock could appreciate in value.',
            ),
            'last_updated?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp (formatted as an ISO 8601 timestamp) when the bull/bear case was last updated in the system.',
            ),
            'ticker?': type('string').describe(
              'The stock ticker symbol for the company associated with the bull and bear case summaries.',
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
  getBenzingaV1ConsensusRatingsTicker: t.procedure
    .input(
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 50000',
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
            buy_ratings: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("The count of 'Buy' ratings from contributing analysts."),
            'consensus_price_target?': type('number').describe(
              'The average price target across all analysts, rounded to 2 decimal places.',
            ),
            'consensus_rating?': type('string').describe(
              "The overall rating category determined by the average consensus weight. Possible values: 'strong_buy', 'buy', 'hold', 'sell', 'strong_sell'.",
            ),
            'consensus_rating_value?': type('number').describe(
              'The numerical average of all consensus weights, rounded to 2 decimal places. Scale ranges from 1 (Strong Sell) to 5 (Strong Buy).',
            ),
            'high_price_target?': type('number').describe(
              'The highest price target among all contributing analysts.',
            ),
            hold_ratings: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("The count of 'Hold' ratings from contributing analysts."),
            'low_price_target?': type('number').describe(
              'The lowest price target among all contributing analysts.',
            ),
            price_target_contributors: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of unique analysts contributing price targets.'),
            ratings_contributors: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The number of unique analysts contributing to the overall ratings consensus.',
              ),
            sell_ratings: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("The count of 'Sell' ratings from contributing analysts."),
            strong_buy_ratings: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("The count of 'Strong Buy' ratings from contributing analysts."),
            strong_sell_ratings: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("The count of 'Strong Sell' ratings from contributing analysts."),
            'ticker?': type('string').describe('The requested ticker.'),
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
  getBenzingaV1Earnings: t.procedure
    .input(
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'importance?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.any_of?': 'string',
        'importance.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'last_updated.any_of?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'date_status?': 'string',
        'date_status.any_of?': 'string',
        'date_status.gt?': 'string',
        'date_status.gte?': 'string',
        'date_status.lt?': 'string',
        'date_status.lte?': 'string',
        'eps_surprise_percent?': 'number',
        'eps_surprise_percent.any_of?': 'string',
        'eps_surprise_percent.gt?': 'number',
        'eps_surprise_percent.gte?': 'number',
        'eps_surprise_percent.lt?': 'number',
        'eps_surprise_percent.lte?': 'number',
        'revenue_surprise_percent?': 'number',
        'revenue_surprise_percent.any_of?': 'string',
        'revenue_surprise_percent.gt?': 'number',
        'revenue_surprise_percent.gte?': 'number',
        'revenue_surprise_percent.lt?': 'number',
        'revenue_surprise_percent.lte?': 'number',
        'fiscal_year?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.any_of?': 'string',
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
        'fiscal_period?': 'string',
        'fiscal_period.any_of?': 'string',
        'fiscal_period.gt?': 'string',
        'fiscal_period.gte?': 'string',
        'fiscal_period.lt?': 'string',
        'fiscal_period.lte?': 'string',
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
            'actual_eps?': type('number').describe(
              'The actual earnings per share (EPS) reported by the company for the given period.',
            ),
            'actual_revenue?': type('number').describe(
              'The actual revenue reported by the company for the given fiscal period.',
            ),
            'benzinga_id?': type('string').describe(
              'The identifier used by Benzinga for this record.',
            ),
            'company_name?': type('string').describe('The name of the company releasing earnings.'),
            'currency?': type('string').describe(
              'The ISO 4217 currency code indicating the denomination in which the figures are reported.',
            ),
            'date?': type('string').describe(
              'The calendar date (formatted as YYYY-MM-DD) when the earnings are scheduled or were reported.',
            ),
            'date_status?': type('string').describe(
              'Indicates whether the date of the earnings report has been confirmed. Possible values include: projected, confirmed.',
            ),
            'eps_method?': type('string').describe(
              'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
            ),
            'eps_surprise?': type('number').describe(
              'The difference between the actual and estimated EPS.',
            ),
            'eps_surprise_percent?': type('number').describe(
              'The EPS surprise relative to the estimate, as a decimal fraction (0.75 = 75%), calculated as eps_surprise divided by the absolute value of estimated_eps. Positive is a beat and negative a miss, even when the estimate is negative. When the estimate is 0 the value is 1 or -1, and estimates near 0 give very large values.',
            ),
            'estimated_eps?': type('number').describe(
              'The analyst consensus estimate for earnings per share (EPS) for the given period.',
            ),
            'estimated_revenue?': type('number').describe(
              "The analyst consensus estimate for the company's revenue in the given period.",
            ),
            'fiscal_period?': type('string').describe(
              'The fiscal period for which the earnings are reported. Examples include: Q1, Q2, H1, FY.',
            ),
            'fiscal_year?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The fiscal year in which the earnings period falls.'),
            'importance?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
              ),
            'last_updated?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
            ),
            'notes?': type('string').describe(
              'Additional context, commentary, or clarifying notes related to the earnings event.',
            ),
            'previous_eps?': type('number').describe(
              "The company's reported earnings per share (EPS) for the previous comparable period.",
            ),
            'previous_revenue?': type('number').describe(
              "The company's revenue for the previous comparable fiscal period.",
            ),
            'revenue_method?': type('string').describe(
              'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), adj (adjusted, non-GAAP figures that exclude certain items like one-time charges or divestitures), and rental (revenue specifically derived from rental operations, typically used by REITs, leasing companies, or businesses with a rental-based model).',
            ),
            'revenue_surprise?': type('number').describe(
              'The difference between the actual and estimated revenue.',
            ),
            'revenue_surprise_percent?': type('number').describe(
              'The revenue surprise relative to the estimate, as a decimal fraction (0.126 = 12.6%), calculated as revenue_surprise divided by the absolute value of estimated_revenue. Positive is a beat and negative a miss.',
            ),
            'ticker?': type('string').describe(
              'The stock symbol of the company reporting earnings.',
            ),
            'time?': type('string').describe(
              'The time (formatted as 24-hour HH:MM:SS EST) when the earnings are scheduled or were reported.',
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
  getBenzingaV1Firms: t.procedure
    .input(
      type({
        'benzinga_id?': 'string',
        'benzinga_id.any_of?': 'string',
        'benzinga_id.gt?': 'string',
        'benzinga_id.gte?': 'string',
        'benzinga_id.lt?': 'string',
        'benzinga_id.lte?': 'string',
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
            'benzinga_id?': type('string').describe(
              'The identifier used by Benzinga for this record.',
            ),
            'currency?': type('string').describe(
              'Primary currency used by the financial firm, with some entries having null values.',
            ),
            'last_updated?': type('string').describe(
              "Timestamp indicating when the firm's information was last modified or verified in the database.",
            ),
            'name?': type('string').describe(
              'The name of a research firm or investment bank which issues ratings.',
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
  getBenzingaV1Guidance: t.procedure
    .input(
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'positioning?': 'string',
        'positioning.any_of?': 'string',
        'positioning.gt?': 'string',
        'positioning.gte?': 'string',
        'positioning.lt?': 'string',
        'positioning.lte?': 'string',
        'importance?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.any_of?': 'string',
        'importance.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'last_updated.any_of?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'fiscal_year?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fiscal_year.any_of?': 'string',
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
        'fiscal_period?': 'string',
        'fiscal_period.any_of?': 'string',
        'fiscal_period.gt?': 'string',
        'fiscal_period.gte?': 'string',
        'fiscal_period.lt?': 'string',
        'fiscal_period.lte?': 'string',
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
            'benzinga_id?': type('string').describe(
              'A unique identifier assigned by Benzinga to the guidance record.',
            ),
            'company_name?': type('string').describe('The name of the company issuing guidance.'),
            'currency?': type('string').describe(
              'The ISO 4217 code representing the currency in which the company issued its guidance figures.',
            ),
            'date?': type('string').describe(
              'The calendar date (formatted as YYYY-MM-DD) when the guidance was issued.',
            ),
            'eps_method?': type('string').describe(
              'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
            ),
            'estimated_eps_guidance?': type('number').describe(
              "The analyst consensus EPS estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
            ),
            'estimated_revenue_guidance?': type('number').describe(
              "The analyst consensus revenue estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
            ),
            'fiscal_period?': type('string').describe(
              'The fiscal quarter to which the guidance applies, such as Q1, Q2, Q3, or Q4.',
            ),
            'fiscal_year?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The fiscal year corresponding to the period for which the guidance is issued.',
              ),
            'importance?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
              ),
            'last_updated?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
            ),
            'max_eps_guidance?': type('number').describe(
              'The highest EPS value the company expects for the fiscal period if a range was provided.',
            ),
            'max_revenue_guidance?': type('number').describe(
              'The highest revenue figure the company expects for the fiscal period if a range was provided.',
            ),
            'min_eps_guidance?': type('number').describe(
              'The lowest EPS value the company expects for the fiscal period if a range was provided.',
            ),
            'min_revenue_guidance?': type('number').describe(
              'The lowest revenue figure the company expects for the fiscal period if a range was provided.',
            ),
            'notes?': type('string').describe(
              'Additional descriptive text or commentary provided about the guidance record.',
            ),
            'positioning?': type('string').describe(
              "Indicates how a particular guidance value is presented relative to other figures disclosed by the company. Possible values are 'primary' (the emphasized figure) and 'secondary' (a supporting or alternate figure)",
            ),
            'previous_max_eps_guidance?': type('number').describe(
              'The highest EPS value issued in a previous guidance record for the same fiscal period.',
            ),
            'previous_max_revenue_guidance?': type('number').describe(
              'The highest revenue value issued in a previous guidance record for the same fiscal period.',
            ),
            'previous_min_eps_guidance?': type('number').describe(
              'The lowest EPS value issued in a previous guidance record for the same fiscal period.',
            ),
            'previous_min_revenue_guidance?': type('number').describe(
              'The lowest revenue value issued in a previous guidance record for the same fiscal period.',
            ),
            'release_type?': type('string').describe(
              "Indicates whether the guidance was issued as part of a scheduled earnings release ('official') or as an unscheduled update ('preliminary').",
            ),
            'revenue_method?': type('string').describe(
              'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles) and adj (adjusted, non-GAAP).',
            ),
            'ticker?': type('string').describe('The stock symbol of the company issuing guidance.'),
            'time?': type('string').describe(
              'The time of day the guidance was announced, in HH:mm:ss format.',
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
  getBenzingaV1Ratings: t.procedure
    .input(
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'importance?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'importance.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_updated?': 'string',
        'last_updated.gt?': 'string',
        'last_updated.gte?': 'string',
        'last_updated.lt?': 'string',
        'last_updated.lte?': 'string',
        'rating_action?': 'string',
        'rating_action.any_of?': 'string',
        'rating_action.gt?': 'string',
        'rating_action.gte?': 'string',
        'rating_action.lt?': 'string',
        'rating_action.lte?': 'string',
        'price_target_action?': 'string',
        'price_target_action.any_of?': 'string',
        'price_target_action.gt?': 'string',
        'price_target_action.gte?': 'string',
        'price_target_action.lt?': 'string',
        'price_target_action.lte?': 'string',
        'benzinga_id?': 'string',
        'benzinga_id.any_of?': 'string',
        'benzinga_id.gt?': 'string',
        'benzinga_id.gte?': 'string',
        'benzinga_id.lt?': 'string',
        'benzinga_id.lte?': 'string',
        'benzinga_analyst_id?': 'string',
        'benzinga_analyst_id.any_of?': 'string',
        'benzinga_analyst_id.gt?': 'string',
        'benzinga_analyst_id.gte?': 'string',
        'benzinga_analyst_id.lt?': 'string',
        'benzinga_analyst_id.lte?': 'string',
        'benzinga_firm_id?': 'string',
        'benzinga_firm_id.any_of?': 'string',
        'benzinga_firm_id.gt?': 'string',
        'benzinga_firm_id.gte?': 'string',
        'benzinga_firm_id.lt?': 'string',
        'benzinga_firm_id.lte?': 'string',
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
            'adjusted_price_target?': type('number').describe(
              'The current price target adjusted for stock splits and dividends.',
            ),
            'analyst?': type('string').describe(
              'The name of the individual analyst who issued the rating.',
            ),
            'benzinga_analyst_id?': type('string').describe(
              'The identifier used by Benzinga for this analyst.',
            ),
            'benzinga_calendar_url?': type('string').describe(
              'A link to the Benzinga calendar page for this ticker',
            ),
            'benzinga_firm_id?': type('string').describe(
              'The identifier used by Benzinga for this firm.',
            ),
            'benzinga_id?': type('string').describe(
              'The identifier used by Benzinga for this record.',
            ),
            'benzinga_news_url?': type('string').describe(
              'A link to the Benzinga articles page for this ticker',
            ),
            'company_name?': type('string').describe('The name of the company being rated.'),
            'currency?': type('string').describe(
              'The ISO 4217 currency code in which the price target is denominated.',
            ),
            'date?': type('string').describe(
              'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
            ),
            'firm?': type('string').describe(
              'The name of the research firm or investment bank issuing the rating.',
            ),
            'importance?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'A subjective indicator of the importance of the earnings event, on a scale from 0 (lowest) to 5 (highest).',
              ),
            'last_updated?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
            ),
            'notes?': type('string').describe('Additional context or commentary.'),
            'previous_adjusted_price_target?': type('number').describe(
              'The previous price target adjusted for stock splits and dividends.',
            ),
            'previous_price_target?': type('number').describe(
              'The previous price target set by the analyst.',
            ),
            'previous_rating?': type('string').describe('The previous rating set by the analyst.'),
            'price_percent_change?': type('number').describe(
              'The percentage change in price target if price target and previous price target exists',
            ),
            'price_target?': type('number').describe(
              'The current price target set by the analyst.',
            ),
            'price_target_action?': type('string').describe(
              'The description of the directional change in price target. Possible values include: raises, lowers, maintains, announces, sets.',
            ),
            'rating?': type('string').describe('The current rating set by the analyst.'),
            'rating_action?': type('string').describe(
              "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
            ),
            'ticker?': type('string').describe('The stock symbol of the company being rated.'),
            'time?': type('string').describe(
              'The time (formatted as 24-hour HH:MM:SS UTC) when the rating was issued.',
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
  getBenzingaV2News: t.procedure
    .input(
      type({
        'published?': 'string',
        'published.gt?': 'string',
        'published.gte?': 'string',
        'published.lt?': 'string',
        'published.lte?': 'string',
        'channels?': 'string',
        'channels.all_of?': 'string',
        'channels.any_of?': 'string',
        'tags?': 'string',
        'tags.all_of?': 'string',
        'tags.any_of?': 'string',
        'author?': 'string',
        'author.any_of?': 'string',
        'author.gt?': 'string',
        'author.gte?': 'string',
        'author.lt?': 'string',
        'author.lte?': 'string',
        'stocks?': 'string',
        'stocks.all_of?': 'string',
        'stocks.any_of?': 'string',
        'tickers?': 'string',
        'tickers.all_of?': 'string',
        'tickers.any_of?': 'string',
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
            author: type('string').describe(
              'The name of the journalist or entity that authored the news article.',
            ),
            benzinga_id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The identifier used by Benzinga for this record.'),
            'body?': type('string').describe('The full text content of the news article.'),
            'channels?': type('string[]').describe(
              "A list of categories or topics that the article belongs to (e.g., 'News', 'Price Target').",
            ),
            'images?': type('string[]').describe('A list of images associated with the article.'),
            last_updated: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp (formatted as an ISO 8601 timestamp) when the news article was last updated in the system.',
            ),
            published: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp (formatted as an ISO 8601 timestamp) when the news article was originally published.',
            ),
            'tags?': type('string[]').describe(
              'A list of tags that describe the themes or content of the article.',
            ),
            'teaser?': type('string').describe(
              "A short summary or lead-in to the news article's content.",
            ),
            'tickers?': type('string[]').describe(
              'A list of stock or crypto tickers mentioned in the article.',
            ),
            title: type('string').describe('The headline of the news article.'),
            url: type('string').describe('The direct link to the source of the news article.'),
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
