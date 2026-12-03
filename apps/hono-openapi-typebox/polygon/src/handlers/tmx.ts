import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  next_url: Type.Optional(
                    Type.String({
                      description: 'If present, this value can be used to fetch the next page.',
                    }),
                  ),
                  request_id: Type.String({ description: 'A request id assigned by the server.' }),
                  results: Type.Array(
                    Type.Object({
                      company_name: Type.Optional(
                        Type.String({ description: 'Full name of the company.' }),
                      ),
                      date: Type.Optional(
                        Type.String({
                          description:
                            'Scheduled date of the corporate event, formatted as YYYY-MM-DD.',
                        }),
                      ),
                      isin: Type.Optional(
                        Type.String({
                          description:
                            "Standard international identifier for the company's common stock.",
                        }),
                      ),
                      name: Type.Optional(
                        Type.String({ description: 'Name or title of the event.' }),
                      ),
                      status: Type.Optional(
                        Type.String({
                          description:
                            'The current status of the event. Possible values include: approved, canceled, confirmed, historical, pending_approval, postponed, and unconfirmed.',
                        }),
                      ),
                      ticker: Type.Optional(
                        Type.String({ description: "The company's stock symbol." }),
                      ),
                      tmx_company_id: Type.Optional(
                        Type.Integer({
                          description: 'Unique numeric identifier for the company used by TMX.',
                        }),
                      ),
                      tmx_record_id: Type.Optional(
                        Type.String({
                          description:
                            'The unique alphanumeric identifier for the event record used by TMX.',
                        }),
                      ),
                      trading_venue: Type.Optional(
                        Type.String({
                          description:
                            "MIC (Market Identifier Code) of the exchange where the company's stock is listed.",
                        }),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description:
                            'The normalized type of corporate event. Possible values include: analyst_day, business_update, capital_markets_day, conference, dividend, earnings_announcement_date, earnings_conference_call, earnings_results_announcement, forum, interim_statement, other_interim_announcement, production_update, research_and_development_day, seminar, shareholder_meeting, sales_update, stock_split, summit, service_level_update, tradeshow, company_travel, and workshop.',
                        }),
                      ),
                      url: Type.Optional(
                        Type.String({
                          description:
                            'URL linking to the primary public source of the event announcement, if available.',
                        }),
                      ),
                    }),
                    { description: 'The results for this request.' },
                  ),
                  status: Type.Literal('OK', {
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
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({
                    description: 'A message describing the source of the error.',
                  }),
                  request_id: Type.String({ description: 'A request id assigned by the server.' }),
                  status: Type.Literal('ERROR', {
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
    toStandardSchemaV1(
      Type.Object({
        date: Type.Optional(Type.String()),
        'date.any_of': Type.Optional(Type.String()),
        'date.gt': Type.Optional(Type.String()),
        'date.gte': Type.Optional(Type.String()),
        'date.lt': Type.Optional(Type.String()),
        'date.lte': Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        'type.any_of': Type.Optional(Type.String()),
        'type.gt': Type.Optional(Type.String()),
        'type.gte': Type.Optional(Type.String()),
        'type.lt': Type.Optional(Type.String()),
        'type.lte': Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        'status.any_of': Type.Optional(Type.String()),
        'status.gt': Type.Optional(Type.String()),
        'status.gte': Type.Optional(Type.String()),
        'status.lt': Type.Optional(Type.String()),
        'status.lte': Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        isin: Type.Optional(Type.String()),
        'isin.any_of': Type.Optional(Type.String()),
        'isin.gt': Type.Optional(Type.String()),
        'isin.gte': Type.Optional(Type.String()),
        'isin.lt': Type.Optional(Type.String()),
        'isin.lte': Type.Optional(Type.String()),
        trading_venue: Type.Optional(Type.String()),
        'trading_venue.any_of': Type.Optional(Type.String()),
        'trading_venue.gt': Type.Optional(Type.String()),
        'trading_venue.gte': Type.Optional(Type.String()),
        'trading_venue.lt': Type.Optional(Type.String()),
        'trading_venue.lte': Type.Optional(Type.String()),
        tmx_company_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tmx_company_id.gt': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tmx_company_id.gte': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tmx_company_id.lt': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tmx_company_id.lte': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tmx_record_id: Type.Optional(Type.String()),
        'tmx_record_id.any_of': Type.Optional(Type.String()),
        'tmx_record_id.gt': Type.Optional(Type.String()),
        'tmx_record_id.gte': Type.Optional(Type.String()),
        'tmx_record_id.lt': Type.Optional(Type.String()),
        'tmx_record_id.lte': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'date.desc' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
