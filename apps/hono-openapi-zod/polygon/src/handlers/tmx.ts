import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const tmxHandler = new Hono().get(
  '/tmx/v1/corporate-events',
  describeRoute({
    description:
      'Contains corporate events and announcements for publicly traded companies, including earnings releases, conferences, dividends, and business updates sourced from TMX.',
    operationId: 'get_tmx_v1_corporate-events',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              count: 1,
              request_id: 1,
              results: [
                {
                  company_name: 'Rollins Inc.',
                  date: '2025-07-23',
                  isin: 'US7757111049',
                  name: 'Q2 2025 Earnings Announcement-After Mkt',
                  status: 'unconfirmed',
                  ticker: 'ROL',
                  tmx_company_id: '2208',
                  tmx_record_id: '4XMW4E9G',
                  trading_venue: 'XNYS',
                  type: 'earnings_announcement_date',
                },
              ],
              status: 'OK',
            },
            schema: resolver(
              z.object({
                next_url: z
                  .string()
                  .meta({
                    description: 'If present, this value can be used to fetch the next page.',
                  })
                  .exactOptional(),
                request_id: z
                  .string()
                  .meta({ description: 'A request id assigned by the server.' }),
                results: z
                  .array(
                    z.object({
                      company_name: z
                        .string()
                        .meta({ description: 'Full name of the company.' })
                        .exactOptional(),
                      date: z
                        .string()
                        .meta({
                          description:
                            'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
                        })
                        .exactOptional(),
                      isin: z
                        .string()
                        .meta({
                          description:
                            "Standard international identifier for the company's common stock.",
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Name or title of the event.' })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({
                          description:
                            'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
                        })
                        .exactOptional(),
                      ticker: z
                        .string()
                        .meta({ description: "The company's stock symbol." })
                        .exactOptional(),
                      tmx_company_id: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description: 'Unique numeric identifier for the company used by TMX.',
                        })
                        .exactOptional(),
                      tmx_record_id: z
                        .string()
                        .meta({
                          description:
                            'The unique alphanumeric identifier for the event record used by TMX.',
                        })
                        .exactOptional(),
                      trading_venue: z
                        .string()
                        .meta({
                          description:
                            "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'URL linking to the primary public source of the event announcement, if available.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'The results for this request.' }),
                status: z
                  .literal('OK')
                  .meta({ description: "The status of this request's response." }),
              }),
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
              z.object({
                error: z
                  .string()
                  .meta({ description: 'A message describing the source of the error.' }),
                request_id: z
                  .string()
                  .meta({ description: 'A request id assigned by the server.' }),
                status: z
                  .literal('ERROR')
                  .meta({ description: "The status of this request's response." }),
              }),
            ),
          },
        },
        description: 'An error message.',
      },
    },
    tags: ['tmx'],
  }),
  validator(
    'query',
    z.object({
      date: z.string().exactOptional(),
      'date.any_of': z.string().exactOptional(),
      'date.gt': z.string().exactOptional(),
      'date.gte': z.string().exactOptional(),
      'date.lt': z.string().exactOptional(),
      'date.lte': z.string().exactOptional(),
      type: z.string().exactOptional(),
      'type.any_of': z.string().exactOptional(),
      'type.gt': z.string().exactOptional(),
      'type.gte': z.string().exactOptional(),
      'type.lt': z.string().exactOptional(),
      'type.lte': z.string().exactOptional(),
      status: z.string().exactOptional(),
      'status.any_of': z.string().exactOptional(),
      'status.gt': z.string().exactOptional(),
      'status.gte': z.string().exactOptional(),
      'status.lt': z.string().exactOptional(),
      'status.lte': z.string().exactOptional(),
      ticker: z.string().exactOptional(),
      'ticker.any_of': z.string().exactOptional(),
      'ticker.gt': z.string().exactOptional(),
      'ticker.gte': z.string().exactOptional(),
      'ticker.lt': z.string().exactOptional(),
      'ticker.lte': z.string().exactOptional(),
      isin: z.string().exactOptional(),
      'isin.any_of': z.string().exactOptional(),
      'isin.gt': z.string().exactOptional(),
      'isin.gte': z.string().exactOptional(),
      'isin.lt': z.string().exactOptional(),
      'isin.lte': z.string().exactOptional(),
      trading_venue: z.string().exactOptional(),
      'trading_venue.any_of': z.string().exactOptional(),
      'trading_venue.gt': z.string().exactOptional(),
      'trading_venue.gte': z.string().exactOptional(),
      'trading_venue.lt': z.string().exactOptional(),
      'trading_venue.lte': z.string().exactOptional(),
      tmx_company_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      'tmx_company_id.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      'tmx_company_id.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      'tmx_company_id.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      'tmx_company_id.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      tmx_record_id: z.string().exactOptional(),
      'tmx_record_id.any_of': z.string().exactOptional(),
      'tmx_record_id.gt': z.string().exactOptional(),
      'tmx_record_id.gte': z.string().exactOptional(),
      'tmx_record_id.lt': z.string().exactOptional(),
      'tmx_record_id.lte': z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().default('date.desc').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
