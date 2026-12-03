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

export const vXHandler = new Hono()
  .get(
    '/vX/reference/ipos',
    describeRoute({
      description:
        'The IPOs API provides access to detailed information about Initial Public Offerings (IPOs), including both upcoming and historical events. With this API, you can query for a comprehensive list of IPOs, along with key details such as the issuer name, ticker symbol, ISIN, IPO date, number of shares offered, expected price range, and final offering price. You can filter the results by status to focus on new, rumors, pending, historical, and more.',
      operationId: 'ListIPOs',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                next_url:
                  'https://api.polygon.io/vX/reference/ipos?cursor=YWN0aXZlPXRydWUmZGF0ZT0yMDIxLTA0LTI1JmxpbWl0PTEmb3JkZXI9YXNjJnBhZ2VfbWFya2VyPUElN0M5YWRjMjY0ZTgyM2E1ZjBiOGUyNDc5YmZiOGE1YmYwNDVkYzU0YjgwMDcyMWE2YmI1ZjBjMjQwMjU4MjFmNGZiJnNvcnQ9dGlja2Vy',
                request_id: '6a7e466379af0a71039d60cc78e72282',
                results: [
                  {
                    announced_date: '2024-06-01',
                    currency_code: 'USD',
                    final_issue_price: 17,
                    highest_offer_price: 17,
                    ipo_status: 'history',
                    isin: 'US75383L1026',
                    issue_end_date: '2024-06-06',
                    issue_start_date: '2024-06-01',
                    issuer_name: 'Rapport Therapeutics Inc.',
                    last_updated: '2024-06-27',
                    listing_date: '2024-06-07',
                    lot_size: 100,
                    lowest_offer_price: 17,
                    max_shares_offered: 8000000,
                    min_shares_offered: 1000000,
                    primary_exchange: 'XNAS',
                    security_description: 'Ordinary Shares',
                    security_type: 'CS',
                    shares_outstanding: 35376457,
                    ticker: 'RAPP',
                    total_offer_size: 136000000,
                    us_code: '75383L102',
                  },
                ],
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          announced_date: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The date when the IPO event was announced.',
                              examples: ['2023-01-01'],
                            }),
                          ),
                          currency_code: Type.Optional(
                            Type.String({
                              description: 'Underlying currency of the security.',
                              examples: ['USD'],
                            }),
                          ),
                          final_issue_price: Type.Optional(
                            Type.Number({
                              description:
                                'The price set by the company and its underwriters before the IPO goes live.',
                              examples: [14.5],
                            }),
                          ),
                          highest_offer_price: Type.Optional(
                            Type.Number({
                              description:
                                'The highest price within the IPO price range that the company might use to price the shares.',
                              examples: [20],
                            }),
                          ),
                          ipo_status: Type.Union(
                            [
                              Type.Literal('direct_listing_process'),
                              Type.Literal('history'),
                              Type.Literal('new'),
                              Type.Literal('pending'),
                              Type.Literal('postponed'),
                              Type.Literal('rumor'),
                              Type.Literal('withdrawn'),
                            ],
                            {
                              description:
                                'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
                              examples: ['history'],
                            },
                          ),
                          isin: Type.Optional(
                            Type.String({
                              description:
                                'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                              examples: ['US0378331005'],
                            }),
                          ),
                          issuer_name: Type.String({
                            description: 'Name of issuer.',
                            examples: ['Apple Inc.'],
                          }),
                          last_updated: Type.String({
                            format: 'date',
                            description: 'The date when the IPO event was last modified.',
                            examples: ['2023-01-02'],
                          }),
                          listing_date: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'First trading date for the newly listed entity.',
                              examples: ['2023-02-01'],
                            }),
                          ),
                          lot_size: Type.Optional(
                            Type.Number({
                              description:
                                'The minimum number of shares that can be bought or sold in a single transaction.',
                              examples: [100],
                            }),
                          ),
                          lowest_offer_price: Type.Optional(
                            Type.Number({
                              description:
                                'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                              examples: [10],
                            }),
                          ),
                          max_shares_offered: Type.Optional(
                            Type.Number({
                              description:
                                'The upper limit of the shares that the company is offering to investors.',
                              examples: [1000],
                            }),
                          ),
                          min_shares_offered: Type.Optional(
                            Type.Number({
                              description:
                                'The lower limit of shares that the company is willing to sell in the IPO.',
                              examples: [1000],
                            }),
                          ),
                          primary_exchange: Type.Optional(
                            Type.String({
                              description:
                                'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                              examples: ['XNAS'],
                            }),
                          ),
                          security_description: Type.Optional(
                            Type.String({
                              description: 'Description of the security.',
                              examples: ['Ordinary Shares - Class A'],
                            }),
                          ),
                          security_type: Type.String({
                            description:
                              'The classification of the stock. For example, "CS" stands for Common Stock.',
                            examples: ['CS'],
                          }),
                          shares_outstanding: Type.Optional(
                            Type.Number({
                              description:
                                'The total number of shares that the company has issued and are held by investors.',
                              examples: [1000000],
                            }),
                          ),
                          ticker: Type.String({
                            description: 'The ticker symbol of the IPO event.',
                            examples: ['TSLA'],
                          }),
                          total_offer_size: Type.Optional(
                            Type.Number({
                              description: 'The total amount raised by the company for IPO.',
                              examples: [1000000],
                            }),
                          ),
                          us_code: Type.Optional(
                            Type.String({
                              description:
                                'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
                              examples: [37833100],
                            }),
                          ),
                        }),
                        { description: 'An array of results containing the requested data.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: "The status of this request's response." }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'A list of IPO events.',
        },
      },
      summary: 'IPOs',
      tags: ['reference:stocks:ipos'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ticker: Type.Optional(Type.String()),
          us_code: Type.Optional(Type.String()),
          isin: Type.Optional(Type.String()),
          listing_date: Type.Optional(Type.String({ format: 'date' })),
          ipo_status: Type.Optional(
            Type.Union([
              Type.Literal('direct_listing_process'),
              Type.Literal('history'),
              Type.Literal('new'),
              Type.Literal('pending'),
              Type.Literal('postponed'),
              Type.Literal('rumor'),
              Type.Literal('withdrawn'),
            ]),
          ),
          'listing_date.gte': Type.Optional(Type.String({ format: 'date' })),
          'listing_date.gt': Type.Optional(Type.String({ format: 'date' })),
          'listing_date.lte': Type.Optional(Type.String({ format: 'date' })),
          'listing_date.lt': Type.Optional(Type.String({ format: 'date' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['desc'],
              default: 'desc',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('listing_date'),
                Type.Literal('ticker'),
                Type.Literal('last_updated'),
                Type.Literal('security_type'),
                Type.Literal('issuer_name'),
                Type.Literal('currency_code'),
                Type.Literal('isin'),
                Type.Literal('us_code'),
                Type.Literal('final_issue_price'),
                Type.Literal('min_shares_offered'),
                Type.Literal('max_shares_offered'),
                Type.Literal('lowest_offer_price'),
                Type.Literal('highest_offer_price'),
                Type.Literal('total_offer_size'),
                Type.Literal('shares_outstanding'),
                Type.Literal('primary_exchange'),
                Type.Literal('lot_size'),
                Type.Literal('security_description'),
                Type.Literal('ipo_status'),
                Type.Literal('announced_date'),
              ],
              { examples: ['listing_date'], default: 'listing_date' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vX/reference/tickers/:id/events',
    describeRoute({
      description:
        'Get a timeline of events for the entity associated with the given ticker, CUSIP, or Composite FIGI.',
      operationId: 'GetEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                request_id: '31d59dda-80e5-4721-8496-d0d32a654afe',
                results: {
                  events: [
                    {
                      date: '2022-06-09',
                      ticker_change: { ticker: 'META' },
                      type: 'ticker_change',
                    },
                    { date: '2012-05-18', ticker_change: { ticker: 'FB' }, type: 'ticker_change' },
                  ],
                  name: 'Meta Platforms, Inc. Class A Common Stock',
                },
                status: 'OK',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    request_id: Type.Optional(
                      Type.String({ description: 'A request id assigned by the server.' }),
                    ),
                    results: Type.Optional(
                      Type.Object(
                        {
                          events: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Object({
                                  date: Type.String({
                                    format: 'date',
                                    description: 'The date the event took place',
                                  }),
                                  event_type: Type.String({
                                    description: 'The type of historical event for the asset',
                                  }),
                                  ticker_change: Type.Optional(
                                    Type.Object(
                                      {
                                        ticker: Type.Optional(
                                          Type.String({ description: 'A ticker symbol' }),
                                        ),
                                      },
                                      { description: 'Details about a ticker change' },
                                    ),
                                  ),
                                }),
                              ]),
                              { description: 'An array of event containing the requested data.' },
                            ),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the asset.' }),
                          ),
                        },
                        {
                          description:
                            'Contains the requested event data for the specified ticker.',
                        },
                      ),
                    ),
                    status: Type.Optional(
                      Type.String({ description: "The status of this request's response." }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Ticker Events.',
        },
        '401': { description: 'Unauthorized - Check our API Key and account status' },
      },
      summary: 'Ticker Events',
      tags: ['reference:tickers:get'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ types: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
