import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    next_url: v.pipe(
                      v.string(),
                      v.description(
                        'If present, this value can be used to fetch the next page of data.',
                      ),
                    ),
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request id assigned by the server.'),
                    ),
                    results: v.pipe(
                      v.array(
                        v.object({
                          announced_date: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description('The date when the IPO event was announced.'),
                              v.metadata({ examples: ['2023-01-01'] }),
                            ),
                          ),
                          currency_code: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Underlying currency of the security.'),
                              v.metadata({ examples: ['USD'] }),
                            ),
                          ),
                          final_issue_price: v.optional(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description(
                                'The price set by the company and its underwriters before the IPO goes live.',
                              ),
                              v.metadata({ examples: [14.5] }),
                            ),
                          ),
                          highest_offer_price: v.optional(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description(
                                'The highest price within the IPO price range that the company might use to price the shares.',
                              ),
                              v.metadata({ examples: [20] }),
                            ),
                          ),
                          ipo_status: v.pipe(
                            v.picklist([
                              'direct_listing_process',
                              'history',
                              'new',
                              'pending',
                              'postponed',
                              'rumor',
                              'withdrawn',
                            ]),
                            v.description(
                              'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
                            ),
                            v.metadata({ examples: ['history'] }),
                          ),
                          isin: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                              ),
                              v.metadata({ examples: ['US0378331005'] }),
                            ),
                          ),
                          issuer_name: v.pipe(
                            v.string(),
                            v.description('Name of issuer.'),
                            v.metadata({ examples: ['Apple Inc.'] }),
                          ),
                          last_updated: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description('The date when the IPO event was last modified.'),
                            v.metadata({ examples: ['2023-01-02'] }),
                          ),
                          listing_date: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description('First trading date for the newly listed entity.'),
                              v.metadata({ examples: ['2023-02-01'] }),
                            ),
                          ),
                          lot_size: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The minimum number of shares that can be bought or sold in a single transaction.',
                              ),
                              v.metadata({ examples: [100] }),
                            ),
                          ),
                          lowest_offer_price: v.optional(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description(
                                'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                              ),
                              v.metadata({ examples: [10] }),
                            ),
                          ),
                          max_shares_offered: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The upper limit of the shares that the company is offering to investors.',
                              ),
                              v.metadata({ examples: [1000] }),
                            ),
                          ),
                          min_shares_offered: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The lower limit of shares that the company is willing to sell in the IPO.',
                              ),
                              v.metadata({ examples: [1000] }),
                            ),
                          ),
                          primary_exchange: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                              ),
                              v.metadata({ examples: ['XNAS'] }),
                            ),
                          ),
                          security_description: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Description of the security.'),
                              v.metadata({ examples: ['Ordinary Shares - Class A'] }),
                            ),
                          ),
                          security_type: v.pipe(
                            v.string(),
                            v.description(
                              'The classification of the stock. For example, "CS" stands for Common Stock.',
                            ),
                            v.metadata({ examples: ['CS'] }),
                          ),
                          shares_outstanding: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'The total number of shares that the company has issued and are held by investors.',
                              ),
                              v.metadata({ examples: [1000000] }),
                            ),
                          ),
                          ticker: v.pipe(
                            v.string(),
                            v.description('The ticker symbol of the IPO event.'),
                            v.metadata({ examples: ['TSLA'] }),
                          ),
                          total_offer_size: v.optional(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The total amount raised by the company for IPO.'),
                              v.metadata({ examples: [1000000] }),
                            ),
                          ),
                          us_code: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
                              ),
                              v.metadata({ examples: [37833100] }),
                            ),
                          ),
                        }),
                      ),
                      v.description('An array of results containing the requested data.'),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description("The status of this request's response."),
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
      v.object({
        ticker: v.optional(v.string()),
        us_code: v.optional(v.string()),
        isin: v.optional(v.string()),
        listing_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ipo_status: v.optional(
          v.picklist([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ]),
        ),
        'listing_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'listing_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'listing_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'listing_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['desc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'listing_date',
          ),
          v.metadata({ examples: ['listing_date'] }),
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
                v.partial(
                  v.object({
                    request_id: v.pipe(
                      v.string(),
                      v.description('A request id assigned by the server.'),
                    ),
                    results: v.pipe(
                      v.partial(
                        v.object({
                          events: v.pipe(
                            v.array(
                              v.union([
                                v.object({
                                  date: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                      ),
                                    ),
                                    v.description('The date the event took place'),
                                  ),
                                  event_type: v.pipe(
                                    v.string(),
                                    v.description('The type of historical event for the asset'),
                                  ),
                                  ticker_change: v.optional(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          ticker: v.pipe(
                                            v.string(),
                                            v.description('A ticker symbol'),
                                          ),
                                        }),
                                      ),
                                      v.description('Details about a ticker change'),
                                    ),
                                  ),
                                }),
                              ]),
                            ),
                            v.description('An array of event containing the requested data.'),
                          ),
                          name: v.pipe(v.string(), v.description('The name of the asset.')),
                        }),
                      ),
                      v.description('Contains the requested event data for the specified ticker.'),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description("The status of this request's response."),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ types: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
