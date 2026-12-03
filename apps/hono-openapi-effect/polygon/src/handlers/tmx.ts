import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  next_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'If present, this value can be used to fetch the next page.',
                    }),
                  ),
                  request_id: Schema.String.annotate({
                    description: 'A request id assigned by the server.',
                  }),
                  results: Schema.Array(
                    Schema.Struct({
                      company_name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Full name of the company.' }),
                      ),
                      date: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
                        }),
                      ),
                      isin: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "Standard international identifier for the company's common stock.",
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name or title of the event.' }),
                      ),
                      status: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
                        }),
                      ),
                      ticker: Schema.optionalKey(
                        Schema.String.annotate({ description: "The company's stock symbol." }),
                      ),
                      tmx_company_id: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description: 'Unique numeric identifier for the company used by TMX.',
                          }),
                      ),
                      tmx_record_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The unique alphanumeric identifier for the event record used by TMX.',
                        }),
                      ),
                      trading_venue: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'URL linking to the primary public source of the event announcement, if available.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'The results for this request.' }),
                  status: Schema.Literal('OK').annotate({
                    description: "The status of this request's response.",
                  }),
                }),
              ),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.String.annotate({
                    description: 'A message describing the source of the error.',
                  }),
                  request_id: Schema.String.annotate({
                    description: 'A request id assigned by the server.',
                  }),
                  status: Schema.Literal('ERROR').annotate({
                    description: "The status of this request's response.",
                  }),
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        date: Schema.optionalKey(Schema.String),
        'date.any_of': Schema.optionalKey(Schema.String),
        'date.gt': Schema.optionalKey(Schema.String),
        'date.gte': Schema.optionalKey(Schema.String),
        'date.lt': Schema.optionalKey(Schema.String),
        'date.lte': Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        'type.any_of': Schema.optionalKey(Schema.String),
        'type.gt': Schema.optionalKey(Schema.String),
        'type.gte': Schema.optionalKey(Schema.String),
        'type.lt': Schema.optionalKey(Schema.String),
        'type.lte': Schema.optionalKey(Schema.String),
        status: Schema.optionalKey(Schema.String),
        'status.any_of': Schema.optionalKey(Schema.String),
        'status.gt': Schema.optionalKey(Schema.String),
        'status.gte': Schema.optionalKey(Schema.String),
        'status.lt': Schema.optionalKey(Schema.String),
        'status.lte': Schema.optionalKey(Schema.String),
        ticker: Schema.optionalKey(Schema.String),
        'ticker.any_of': Schema.optionalKey(Schema.String),
        'ticker.gt': Schema.optionalKey(Schema.String),
        'ticker.gte': Schema.optionalKey(Schema.String),
        'ticker.lt': Schema.optionalKey(Schema.String),
        'ticker.lte': Schema.optionalKey(Schema.String),
        isin: Schema.optionalKey(Schema.String),
        'isin.any_of': Schema.optionalKey(Schema.String),
        'isin.gt': Schema.optionalKey(Schema.String),
        'isin.gte': Schema.optionalKey(Schema.String),
        'isin.lt': Schema.optionalKey(Schema.String),
        'isin.lte': Schema.optionalKey(Schema.String),
        trading_venue: Schema.optionalKey(Schema.String),
        'trading_venue.any_of': Schema.optionalKey(Schema.String),
        'trading_venue.gt': Schema.optionalKey(Schema.String),
        'trading_venue.gte': Schema.optionalKey(Schema.String),
        'trading_venue.lt': Schema.optionalKey(Schema.String),
        'trading_venue.lte': Schema.optionalKey(Schema.String),
        tmx_company_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        'tmx_company_id.gt': Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        'tmx_company_id.gte': Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        'tmx_company_id.lt': Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        'tmx_company_id.lte': Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        tmx_record_id: Schema.optionalKey(Schema.String),
        'tmx_record_id.any_of': Schema.optionalKey(Schema.String),
        'tmx_record_id.gt': Schema.optionalKey(Schema.String),
        'tmx_record_id.gte': Schema.optionalKey(Schema.String),
        'tmx_record_id.lt': Schema.optionalKey(Schema.String),
        'tmx_record_id.lte': Schema.optionalKey(Schema.String),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.desc'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
