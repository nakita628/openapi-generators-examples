import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If present, this value can be used to fetch the next page of data.',
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          announced_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'The date when the IPO event was announced.',
                              jsonSchemaExamples: ['2023-01-01'],
                            }),
                          ),
                          currency_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Underlying currency of the security.',
                              jsonSchemaExamples: ['USD'],
                            }),
                          ),
                          final_issue_price: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The price set by the company and its underwriters before the IPO goes live.',
                              jsonSchemaExamples: [14.5],
                            }),
                          ),
                          highest_offer_price: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The highest price within the IPO price range that the company might use to price the shares.',
                              jsonSchemaExamples: [20],
                            }),
                          ),
                          ipo_status: Schema.Literals([
                            'direct_listing_process',
                            'history',
                            'new',
                            'pending',
                            'postponed',
                            'rumor',
                            'withdrawn',
                          ]).annotate({
                            description:
                              'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
                            jsonSchemaExamples: ['history'],
                          }),
                          isin: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
                              jsonSchemaExamples: ['US0378331005'],
                            }),
                          ),
                          issuer_name: Schema.String.annotate({
                            description: 'Name of issuer.',
                            jsonSchemaExamples: ['Apple Inc.'],
                          }),
                          last_updated: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'The date when the IPO event was last modified.',
                            jsonSchemaExamples: ['2023-01-02'],
                          }),
                          listing_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'First trading date for the newly listed entity.',
                              jsonSchemaExamples: ['2023-02-01'],
                            }),
                          ),
                          lot_size: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The minimum number of shares that can be bought or sold in a single transaction.',
                              jsonSchemaExamples: [100],
                            }),
                          ),
                          lowest_offer_price: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
                              jsonSchemaExamples: [10],
                            }),
                          ),
                          max_shares_offered: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The upper limit of the shares that the company is offering to investors.',
                              jsonSchemaExamples: [1000],
                            }),
                          ),
                          min_shares_offered: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The lower limit of shares that the company is willing to sell in the IPO.',
                              jsonSchemaExamples: [1000],
                            }),
                          ),
                          primary_exchange: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
                              jsonSchemaExamples: ['XNAS'],
                            }),
                          ),
                          security_description: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Description of the security.',
                              jsonSchemaExamples: ['Ordinary Shares - Class A'],
                            }),
                          ),
                          security_type: Schema.String.annotate({
                            description:
                              'The classification of the stock. For example, "CS" stands for Common Stock.',
                            jsonSchemaExamples: ['CS'],
                          }),
                          shares_outstanding: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The total number of shares that the company has issued and are held by investors.',
                              jsonSchemaExamples: [1000000],
                            }),
                          ),
                          ticker: Schema.String.annotate({
                            description: 'The ticker symbol of the IPO event.',
                            jsonSchemaExamples: ['TSLA'],
                          }),
                          total_offer_size: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'The total amount raised by the company for IPO.',
                              jsonSchemaExamples: [1000000],
                            }),
                          ),
                          us_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
                              jsonSchemaExamples: [37833100],
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'An array of results containing the requested data.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          us_code: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          listing_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          ipo_status: Schema.optionalKey(
            Schema.Literals([
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ]),
          ),
          'listing_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'listing_date.gt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'listing_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'listing_date.lt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['desc'] }),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals([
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
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('listing_date')))
            .annotate({ jsonSchemaExamples: ['listing_date'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A request id assigned by the server.',
                      }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Struct({
                        events: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Struct({
                                date: Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ).annotate({ description: 'The date the event took place' }),
                                event_type: Schema.String.annotate({
                                  description: 'The type of historical event for the asset',
                                }),
                                ticker_change: Schema.optionalKey(
                                  Schema.Struct({
                                    ticker: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'A ticker symbol' }),
                                    ),
                                  }).annotate({ description: 'Details about a ticker change' }),
                                ),
                              }),
                            ]),
                          ).annotate({
                            description: 'An array of event containing the requested data.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The name of the asset.' }),
                        ),
                      }).annotate({
                        description: 'Contains the requested event data for the specified ticker.',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The status of this request's response.",
                      }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ types: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
