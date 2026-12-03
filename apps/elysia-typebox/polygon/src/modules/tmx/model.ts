import { t, type UnwrapSchema } from 'elysia'

export const TmxModel = {
  getTmxV1CorporateEventsQuery: t.Object({
    date: t.Optional(t.String()),
    'date.any_of': t.Optional(t.String()),
    'date.gt': t.Optional(t.String()),
    'date.gte': t.Optional(t.String()),
    'date.lt': t.Optional(t.String()),
    'date.lte': t.Optional(t.String()),
    type: t.Optional(t.String()),
    'type.any_of': t.Optional(t.String()),
    'type.gt': t.Optional(t.String()),
    'type.gte': t.Optional(t.String()),
    'type.lt': t.Optional(t.String()),
    'type.lte': t.Optional(t.String()),
    status: t.Optional(t.String()),
    'status.any_of': t.Optional(t.String()),
    'status.gt': t.Optional(t.String()),
    'status.gte': t.Optional(t.String()),
    'status.lt': t.Optional(t.String()),
    'status.lte': t.Optional(t.String()),
    ticker: t.Optional(t.String()),
    'ticker.any_of': t.Optional(t.String()),
    'ticker.gt': t.Optional(t.String()),
    'ticker.gte': t.Optional(t.String()),
    'ticker.lt': t.Optional(t.String()),
    'ticker.lte': t.Optional(t.String()),
    isin: t.Optional(t.String()),
    'isin.any_of': t.Optional(t.String()),
    'isin.gt': t.Optional(t.String()),
    'isin.gte': t.Optional(t.String()),
    'isin.lt': t.Optional(t.String()),
    'isin.lte': t.Optional(t.String()),
    trading_venue: t.Optional(t.String()),
    'trading_venue.any_of': t.Optional(t.String()),
    'trading_venue.gt': t.Optional(t.String()),
    'trading_venue.gte': t.Optional(t.String()),
    'trading_venue.lt': t.Optional(t.String()),
    'trading_venue.lte': t.Optional(t.String()),
    tmx_company_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'tmx_company_id.gt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'tmx_company_id.gte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'tmx_company_id.lt': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'tmx_company_id.lte': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    tmx_record_id: t.Optional(t.String()),
    'tmx_record_id.any_of': t.Optional(t.String()),
    'tmx_record_id.gt': t.Optional(t.String()),
    'tmx_record_id.gte': t.Optional(t.String()),
    'tmx_record_id.lt': t.Optional(t.String()),
    'tmx_record_id.lte': t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000, default: 100 })),
    sort: t.Optional(t.String({ default: 'date.desc' })),
  }),
  getTmxV1CorporateEventsResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        company_name: t.Optional(t.String({ description: 'Full name of the company.' })),
        date: t.Optional(
          t.String({
            description: 'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
          }),
        ),
        isin: t.Optional(
          t.String({
            description: "Standard international identifier for the company's common stock.",
          }),
        ),
        name: t.Optional(t.String({ description: 'Name or title of the event.' })),
        status: t.Optional(
          t.String({
            description:
              'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
          }),
        ),
        ticker: t.Optional(t.String({ description: "The company's stock symbol." })),
        tmx_company_id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Unique numeric identifier for the company used by TMX.',
          }),
        ),
        tmx_record_id: t.Optional(
          t.String({
            description: 'The unique alphanumeric identifier for the event record used by TMX.',
          }),
        ),
        trading_venue: t.Optional(
          t.String({
            description:
              "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
          }),
        ),
        type: t.Optional(
          t.String({
            description:
              'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
          }),
        ),
        url: t.Optional(
          t.String({
            description:
              'URL linking to the primary public source of the event announcement, if available.',
          }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  getTmxV1CorporateEventsResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type TmxModel = { [k in keyof typeof TmxModel]: UnwrapSchema<(typeof TmxModel)[k]> }
