import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tmxRouter = t.router({
  getTmxV1CorporateEvents: t.procedure
    .input(
      type({
        'date?': 'string',
        'date.any_of?': 'string',
        'date.gt?': 'string',
        'date.gte?': 'string',
        'date.lt?': 'string',
        'date.lte?': 'string',
        'type?': 'string',
        'type.any_of?': 'string',
        'type.gt?': 'string',
        'type.gte?': 'string',
        'type.lt?': 'string',
        'type.lte?': 'string',
        'status?': 'string',
        'status.any_of?': 'string',
        'status.gt?': 'string',
        'status.gte?': 'string',
        'status.lt?': 'string',
        'status.lte?': 'string',
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'isin?': 'string',
        'isin.any_of?': 'string',
        'isin.gt?': 'string',
        'isin.gte?': 'string',
        'isin.lt?': 'string',
        'isin.lte?': 'string',
        'trading_venue?': 'string',
        'trading_venue.any_of?': 'string',
        'trading_venue.gt?': 'string',
        'trading_venue.gte?': 'string',
        'trading_venue.lt?': 'string',
        'trading_venue.lte?': 'string',
        'tmx_company_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_company_id.gt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_company_id.gte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_company_id.lt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_company_id.lte?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tmx_record_id?': 'string',
        'tmx_record_id.any_of?': 'string',
        'tmx_record_id.gt?': 'string',
        'tmx_record_id.gte?': 'string',
        'tmx_record_id.lt?': 'string',
        'tmx_record_id.lte?': 'string',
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
            'company_name?': type('string').describe('Full name of the company.'),
            'date?': type('string').describe(
              'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
            ),
            'isin?': type('string').describe(
              "Standard international identifier for the company's common stock.",
            ),
            'name?': type('string').describe('Name or title of the event.'),
            'status?': type('string').describe(
              'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
            ),
            'ticker?': type('string').describe("The company's stock symbol."),
            'tmx_company_id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Unique numeric identifier for the company used by TMX.'),
            'tmx_record_id?': type('string').describe(
              'The unique alphanumeric identifier for the event record used by TMX.',
            ),
            'trading_venue?': type('string').describe(
              "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
            ),
            'type?': type('string').describe(
              'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
            ),
            'url?': type('string').describe(
              'URL linking to the primary public source of the event announcement, if available.',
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
})
