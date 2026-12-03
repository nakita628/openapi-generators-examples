import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'next_url?': type('string').describe(
                    'If present, this value can be used to fetch the next page of data.',
                  ),
                  'request_id?': type('string').describe('A request id assigned by the server.'),
                  'results?': type(
                    type({
                      'announced_date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('The date when the IPO event was announced.'),
                      'currency_code?': type('string').describe(
                        'Underlying currency of the security.',
                      ),
                      'final_issue_price?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe(
                          'The price set by the company and its underwriters before the IPO goes live.',
                        ),
                      'highest_offer_price?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe(
                          'The highest price within the IPO price range that the company might use to price the shares.',
                        ),
                      ipo_status: type(
                        "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
                      ).describe(
                        'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
                      ),
                      'isin?': type('string').describe(
                        'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                      ),
                      issuer_name: type('string').describe('Name of issuer.'),
                      last_updated: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('The date when the IPO event was last modified.'),
                      'listing_date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('First trading date for the newly listed entity.'),
                      'lot_size?': type('number').describe(
                        'The minimum number of shares that can be bought or sold in a single transaction.',
                      ),
                      'lowest_offer_price?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe(
                          'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                        ),
                      'max_shares_offered?': type('number').describe(
                        'The upper limit of the shares that the company is offering to investors.',
                      ),
                      'min_shares_offered?': type('number').describe(
                        'The lower limit of shares that the company is willing to sell in the IPO.',
                      ),
                      'primary_exchange?': type('string').describe(
                        'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                      ),
                      'security_description?': type('string').describe(
                        'Description of the security.',
                      ),
                      security_type: type('string').describe(
                        'The classification of the stock. For example, "CS" stands for Common Stock.',
                      ),
                      'shares_outstanding?': type('number').describe(
                        'The total number of shares that the company has issued and are held by investors.',
                      ),
                      ticker: type('string').describe('The ticker symbol of the IPO event.'),
                      'total_offer_size?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The total amount raised by the company for IPO.'),
                      'us_code?': type('string').describe(
                        'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
                      ),
                    }),
                  )
                    .array()
                    .describe('An array of results containing the requested data.'),
                  'status?': type('string').describe("The status of this request's response."),
                }),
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
      type({
        'ticker?': 'string',
        'us_code?': 'string',
        'isin?': 'string',
        'listing_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ipo_status?':
          "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
        'listing_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'listing_date.gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'listing_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'listing_date.lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': type.enumerated(
          'listing_date',
          'ticker',
          'last_updated',
          'security_type',
          'issuer_name',
          'currency_code',
          'isin',
          'us_code',
          'final_issue_price',
          'min_shares_offered',
          'max_shares_offered',
          'lowest_offer_price',
          'highest_offer_price',
          'total_offer_size',
          'shares_outstanding',
          'primary_exchange',
          'lot_size',
          'security_description',
          'ipo_status',
          'announced_date',
        ),
      }),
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
                type({
                  'request_id?': type('string').describe('A request id assigned by the server.'),
                  'results?': type({
                    'events?': type(
                      type({
                        date: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ).describe('The date the event took place'),
                        event_type: type('string').describe(
                          'The type of historical event for the asset',
                        ),
                        'ticker_change?': type({
                          'ticker?': type('string').describe('A ticker symbol'),
                        }).describe('Details about a ticker change'),
                      }),
                    )
                      .array()
                      .describe('An array of event containing the requested data.'),
                    'name?': type('string').describe('The name of the asset.'),
                  }).describe('Contains the requested event data for the specified ticker.'),
                  'status?': type('string').describe("The status of this request's response."),
                }),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'types?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
