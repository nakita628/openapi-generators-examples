import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const benzingaHandler = new Hono()
  .get(
    '/benzinga/v1/analyst-insights',
    describeRoute({
      description:
        'A comprehensive database of financial analyst insights and ratings for various publicly traded companies, capturing detailed information about analyst recommendations and price targets.',
      operationId: 'get_benzinga_v1_analyst-insights',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    benzinga_firm_id: '606af0aa6538960001bced21',
                    benzinga_id: '681363c1fd0258abcbedc074',
                    benzinga_rating_id: '6813624c09c1f6000103ac25',
                    date: '2025-05-01',
                    firm: 'Needham',
                    insight:
                      "Needham maintained their Buy rating on Etsy's stock with a price target of $55.00.  \n\n **Growth Initiatives and Market Penetration**: Etsy's focus on growth initiatives, including leveraging its app for a more personalized shopping experience and marketing, has been a key factor in maintaining its Buy rating. The company's ability to drive greater consideration and purchase frequency through technology and product initiatives, alongside its significant app penetration of gross merchandise sales (GMS), showcases its strong position to capture more of the consumer wallet.\n\n**Resilience Amid Economic Uncertainty**: Despite the economic uncertainty, including potential impacts from tariffs, Etsy's asset-light model and strategic focus on product enhancements position it to navigate macro headwinds effectively. The company's efforts to lean into paid social channels for marketing and its ability to adapt to changes in consumer behavior underline its resilience and potential for sustained growth, supporting the Buy rating.",
                    last_updated: '2025-05-01T12:06:36Z',
                    price_target: 55,
                    rating: 'buy',
                    rating_action: 'maintains',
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
                        benzinga_firm_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for the firm record.',
                          }),
                        ),
                        benzinga_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for this record.',
                          }),
                        ),
                        benzinga_rating_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for the rating record.',
                          }),
                        ),
                        company_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the company being rated.',
                          }),
                        ),
                        date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
                          }),
                        ),
                        firm: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The name of the research firm or investment bank issuing the rating.',
                          }),
                        ),
                        insight: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Narrative commentary or reasoning provided by the analyst or firm to explain the rating or price target.',
                          }),
                        ),
                        last_updated: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
                          }),
                        ),
                        price_target: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The current price target set by the analyst.',
                          }),
                        ),
                        rating: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The current rating set by the analyst.',
                          }),
                        ),
                        rating_action: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
                          }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The stock symbol of the company being rated.',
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
      tags: ['benzinga'],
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
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
          firm: Schema.optionalKey(Schema.String),
          'firm.any_of': Schema.optionalKey(Schema.String),
          'firm.gt': Schema.optionalKey(Schema.String),
          'firm.gte': Schema.optionalKey(Schema.String),
          'firm.lt': Schema.optionalKey(Schema.String),
          'firm.lte': Schema.optionalKey(Schema.String),
          rating_action: Schema.optionalKey(Schema.String),
          'rating_action.any_of': Schema.optionalKey(Schema.String),
          'rating_action.gt': Schema.optionalKey(Schema.String),
          'rating_action.gte': Schema.optionalKey(Schema.String),
          'rating_action.lt': Schema.optionalKey(Schema.String),
          'rating_action.lte': Schema.optionalKey(Schema.String),
          benzinga_firm_id: Schema.optionalKey(Schema.String),
          'benzinga_firm_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lte': Schema.optionalKey(Schema.String),
          benzinga_rating_id: Schema.optionalKey(Schema.String),
          'benzinga_rating_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_rating_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_rating_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_rating_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_rating_id.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('last_updated.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/analysts',
    describeRoute({
      description:
        'A comprehensive database of financial analysts, containing detailed performance metrics and identification information for individual analysts across various financial firms.',
      operationId: 'get_benzinga_v1_analysts',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    benzinga_firm_id: '5e17143f7da4190001b2eaa6',
                    benzinga_id: '65eb18289b25ca0001b34332',
                    firm_name: 'B of A Securities',
                    full_name: 'Alice Xiao',
                    last_updated: '2025-05-19T04:31:12Z',
                    overall_avg_return: 12.48,
                    overall_avg_return_percentile: 66.53,
                    overall_success_rate: 100,
                    smart_score: 67.94,
                    total_ratings: 4,
                    total_ratings_percentile: 32.17,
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
                        benzinga_firm_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The unique identifier assigned by Benzinga to the research firm or investment bank.',
                          }),
                        ),
                        benzinga_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for this record.',
                          }),
                        ),
                        firm_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The name of the research firm or investment bank issuing the ratings.',
                          }),
                        ),
                        full_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The full name of the analyst associated with the ratings.',
                          }),
                        ),
                        last_updated: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the analyst record was last updated in the system.',
                          }),
                        ),
                        overall_avg_return: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The average percent price difference per rating since the date of recommendation.',
                          }),
                        ),
                        overall_avg_return_percentile: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The analyst's percentile rank based on average return, relative to other analysts.",
                          }),
                        ),
                        overall_success_rate: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The percentage of gain/loss ratings that resulted in a gain overall.',
                          }),
                        ),
                        smart_score: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'A weighted average of the total_ratings_percentile, overall_avg_return_percentile, and overall_success_rate.',
                          }),
                        ),
                        total_ratings: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total number of ratings issued by the analyst included in the performance calculation.',
                          }),
                        ),
                        total_ratings_percentile: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The analyst's percentile rank based on the total number of ratings issued, relative to other analysts.",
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
      tags: ['benzinga'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          benzinga_id: Schema.optionalKey(Schema.String),
          'benzinga_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_id.lte': Schema.optionalKey(Schema.String),
          benzinga_firm_id: Schema.optionalKey(Schema.String),
          'benzinga_firm_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lte': Schema.optionalKey(Schema.String),
          firm_name: Schema.optionalKey(Schema.String),
          'firm_name.any_of': Schema.optionalKey(Schema.String),
          'firm_name.gt': Schema.optionalKey(Schema.String),
          'firm_name.gte': Schema.optionalKey(Schema.String),
          'firm_name.lt': Schema.optionalKey(Schema.String),
          'firm_name.lte': Schema.optionalKey(Schema.String),
          full_name: Schema.optionalKey(Schema.String),
          'full_name.any_of': Schema.optionalKey(Schema.String),
          'full_name.gt': Schema.optionalKey(Schema.String),
          'full_name.gte': Schema.optionalKey(Schema.String),
          'full_name.lt': Schema.optionalKey(Schema.String),
          'full_name.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('full_name.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/bulls-bears-say',
    describeRoute({
      description:
        'A comprehensive database of analyst bull and bear case summaries for publicly traded companies, providing concise summaries of both bullish and bearish investment arguments to help investors see both sides of the story before making investment decisions.',
      operationId: 'get_benzinga_v1_bulls-bears-say',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    bear_case:
                      'Apple faces increasing regulatory scrutiny globally, potential market saturation in core iPhone markets, and intense competition in emerging categories. Supply chain vulnerabilities and dependence on China for manufacturing pose significant risks, while slowing innovation cycles could impact premium pricing.',
                    benzinga_id: '550e8400-e29b-41d4-a716-446655440000',
                    bull_case:
                      "Apple's strong ecosystem integration, loyal customer base, and continued innovation in services and hardware drive sustainable revenue growth. The company's expanding services segment provides high-margin recurring revenue, while its brand strength and pricing power maintain premium market positioning.",
                    last_updated: '2025-12-16T10:30:00Z',
                    ticker: 'AAPL',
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
                        bear_case: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A concise summary of the bearish investment thesis, highlighting potential risks, challenges, and reasons why the stock could decline in value.',
                          }),
                        ),
                        benzinga_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The unique identifier used by Benzinga for this bull/bear case record.',
                          }),
                        ),
                        bull_case: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A concise summary of the bullish investment thesis, highlighting positive aspects, growth opportunities, and reasons why the stock could appreciate in value.',
                          }),
                        ),
                        last_updated: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the bull/bear case was last updated in the system.',
                          }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The stock ticker symbol for the company associated with the bull and bear case summaries.',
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
      tags: ['benzinga'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          benzinga_id: Schema.optionalKey(Schema.String),
          'benzinga_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_id.lte': Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(5000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ticker.desc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/consensus-ratings/:ticker',
    describeRoute({
      description:
        'A comprehensive financial consensus ratings table that aggregates analyst recommendations and price targets for individual stock tickers, capturing detailed rating breakdowns and statistical insights.',
      operationId: 'get_benzinga_v1_consensus-ratings_ticker',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    buy_ratings: 6,
                    consensus_price_target: 23.28,
                    consensus_rating: 'hold',
                    consensus_rating_value: 4.14,
                    high_price_target: 32.14,
                    hold_ratings: 3,
                    low_price_target: 6.34,
                    price_target_contributors: 15,
                    ratings_contributors: 14,
                    sell_ratings: 0,
                    strong_buy_ratings: 5,
                    strong_sell_ratings: 0,
                    ticker: 'AAPL',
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
                        buy_ratings: Schema.Union([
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
                            description: "The count of 'Buy' ratings from contributing analysts.",
                          }),
                        consensus_price_target: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The average price target across all analysts, rounded to 2 decimal places.',
                          }),
                        ),
                        consensus_rating: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The overall rating category determined by the average consensus weight. Possible values: 'strong_buy', 'buy', 'hold', 'sell', 'strong_sell'.",
                          }),
                        ),
                        consensus_rating_value: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The numerical average of all consensus weights, rounded to 2 decimal places. Scale ranges from 1 (Strong Sell) to 5 (Strong Buy).',
                          }),
                        ),
                        high_price_target: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The highest price target among all contributing analysts.',
                          }),
                        ),
                        hold_ratings: Schema.Union([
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
                            description: "The count of 'Hold' ratings from contributing analysts.",
                          }),
                        low_price_target: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The lowest price target among all contributing analysts.',
                          }),
                        ),
                        price_target_contributors: Schema.Union([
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
                            description:
                              'The number of unique analysts contributing price targets.',
                          }),
                        ratings_contributors: Schema.Union([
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
                            description:
                              'The number of unique analysts contributing to the overall ratings consensus.',
                          }),
                        sell_ratings: Schema.Union([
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
                            description: "The count of 'Sell' ratings from contributing analysts.",
                          }),
                        strong_buy_ratings: Schema.Union([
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
                            description:
                              "The count of 'Strong Buy' ratings from contributing analysts.",
                          }),
                        strong_sell_ratings: Schema.Union([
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
                            description:
                              "The count of 'Strong Sell' ratings from contributing analysts.",
                          }),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The requested ticker.' }),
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
      tags: ['benzinga'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/earnings',
    describeRoute({
      description:
        'This table contains earnings data from Benzinga, tracking both actual and estimated financial metrics for publicly traded companies. It includes EPS and revenue figures with surprise calculations, along with metadata like fiscal periods, company identifiers, and reporting timestamps.',
      operationId: 'get_benzinga_v1_earnings',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    actual_eps: -0.19,
                    actual_revenue: 17566000,
                    benzinga_id: '651bcd8d7e4d6000011f2232',
                    company_name: 'Guardforce AI Co',
                    currency: 'USD',
                    date: '2029-09-24',
                    date_status: 'confirmed',
                    eps_method: 'GAAP',
                    fiscal_period: 'H1',
                    fiscal_year: 2024,
                    importance: 1,
                    last_updated: '2025-01-07T10:19:50Z',
                    previous_eps: -0.75,
                    previous_revenue: 18413292,
                    revenue_method: 'GAAP',
                    ticker: 'GFAI',
                    time: '07:00:00',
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
                        actual_eps: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The actual earnings per share (EPS) reported by the company for the given period.',
                          }),
                        ),
                        actual_revenue: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The actual revenue reported by the company for the given fiscal period.',
                          }),
                        ),
                        benzinga_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for this record.',
                          }),
                        ),
                        company_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the company releasing earnings.',
                          }),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The ISO 4217 currency code indicating the denomination in which the figures are reported.',
                          }),
                        ),
                        date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The calendar date (formatted as YYYY-MM-DD) when the earnings are scheduled or were reported.',
                          }),
                        ),
                        date_status: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Indicates whether the date of the earnings report has been confirmed. Possible values include: projected, confirmed.',
                          }),
                        ),
                        eps_method: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
                          }),
                        ),
                        eps_surprise: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The difference between the actual and estimated EPS.',
                          }),
                        ),
                        eps_surprise_percent: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The EPS surprise relative to the estimate, as a decimal fraction (0.75 = 75%), calculated as eps_surprise divided by the absolute value of estimated_eps. Positive is a beat and negative a miss, even when the estimate is negative. When the estimate is 0 the value is 1 or -1, and estimates near 0 give very large values.',
                          }),
                        ),
                        estimated_eps: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The analyst consensus estimate for earnings per share (EPS) for the given period.',
                          }),
                        ),
                        estimated_revenue: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The analyst consensus estimate for the company's revenue in the given period.",
                          }),
                        ),
                        fiscal_period: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The fiscal period for which the earnings are reported. Examples include: Q1, Q2, H1, FY.',
                          }),
                        ),
                        fiscal_year: Schema.optionalKey(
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
                              description: 'The fiscal year in which the earnings period falls.',
                            }),
                        ),
                        importance: Schema.optionalKey(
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
                              description:
                                'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
                            }),
                        ),
                        last_updated: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
                          }),
                        ),
                        notes: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Additional context, commentary, or clarifying notes related to the earnings event.',
                          }),
                        ),
                        previous_eps: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The company's reported earnings per share (EPS) for the previous comparable period.",
                          }),
                        ),
                        previous_revenue: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The company's revenue for the previous comparable fiscal period.",
                          }),
                        ),
                        revenue_method: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), adj (adjusted, non-GAAP figures that exclude certain items like one-time charges or divestitures), and rental (revenue specifically derived from rental operations, typically used by REITs, leasing companies, or businesses with a rental-based model).',
                          }),
                        ),
                        revenue_surprise: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The difference between the actual and estimated revenue.',
                          }),
                        ),
                        revenue_surprise_percent: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The revenue surprise relative to the estimate, as a decimal fraction (0.126 = 12.6%), calculated as revenue_surprise divided by the absolute value of estimated_revenue. Positive is a beat and negative a miss.',
                          }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The stock symbol of the company reporting earnings.',
                          }),
                        ),
                        time: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The time (formatted as 24-hour HH:MM:SS EST) when the earnings are scheduled or were reported.',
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
      tags: ['benzinga'],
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
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          importance: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.any_of': Schema.optionalKey(Schema.String),
          'importance.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.any_of': Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
          date_status: Schema.optionalKey(Schema.String),
          'date_status.any_of': Schema.optionalKey(Schema.String),
          'date_status.gt': Schema.optionalKey(Schema.String),
          'date_status.gte': Schema.optionalKey(Schema.String),
          'date_status.lt': Schema.optionalKey(Schema.String),
          'date_status.lte': Schema.optionalKey(Schema.String),
          eps_surprise_percent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'eps_surprise_percent.any_of': Schema.optionalKey(Schema.String),
          'eps_surprise_percent.gt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'eps_surprise_percent.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'eps_surprise_percent.lt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'eps_surprise_percent.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          revenue_surprise_percent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'revenue_surprise_percent.any_of': Schema.optionalKey(Schema.String),
          'revenue_surprise_percent.gt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'revenue_surprise_percent.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'revenue_surprise_percent.lt': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'revenue_surprise_percent.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          fiscal_year: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.any_of': Schema.optionalKey(Schema.String),
          'fiscal_year.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fiscal_period: Schema.optionalKey(Schema.String),
          'fiscal_period.any_of': Schema.optionalKey(Schema.String),
          'fiscal_period.gt': Schema.optionalKey(Schema.String),
          'fiscal_period.gte': Schema.optionalKey(Schema.String),
          'fiscal_period.lt': Schema.optionalKey(Schema.String),
          'fiscal_period.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('last_updated.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/firms',
    describeRoute({
      description:
        'A comprehensive database of financial firms, tracking unique identifiers, names, and basic metadata for various financial institutions and research firms.',
      operationId: 'get_benzinga_v1_firms',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    benzinga_id: '5e147c6b7da4190001b287b4',
                    currency: 'USD',
                    last_updated: '2020-01-07T12:41:25Z',
                    name: 'Piper Sandler',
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
                        benzinga_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for this record.',
                          }),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Primary currency used by the financial firm, with some entries having null values.',
                          }),
                        ),
                        last_updated: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Timestamp indicating when the firm's information was last modified or verified in the database.",
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The name of a research firm or investment bank which issues ratings.',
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
      tags: ['benzinga'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          benzinga_id: Schema.optionalKey(Schema.String),
          'benzinga_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_id.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/guidance',
    describeRoute({
      description:
        'A comprehensive database of financial guidance and earnings estimates for various companies, capturing key metrics related to earnings per share (EPS) and revenue projections across different fiscal periods.',
      operationId: 'get_benzinga_v1_guidance',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    benzinga_id: '682b28a9c068240001a9fded',
                    company_name: 'Bath & Body Works',
                    currency: 'USD',
                    date: '2025-05-19',
                    eps_method: 'adj',
                    estimated_eps_guidance: 3.52,
                    estimated_revenue_guidance: 7470000000,
                    fiscal_period: 'FY',
                    fiscal_year: 2025,
                    importance: 3,
                    last_updated: '2025-05-19T12:54:04Z',
                    max_eps_guidance: 3.6,
                    max_revenue_guidance: 7526000000,
                    min_eps_guidance: 3.25,
                    min_revenue_guidance: 7380000000,
                    notes: 'Revenue for 2025 FY is expected to up by 1 to 3% YoY from $7.307B',
                    positioning: 'primary',
                    previous_max_eps_guidance: 3.6,
                    previous_max_revenue_guidance: 7526000000,
                    previous_min_eps_guidance: 3.25,
                    previous_min_revenue_guidance: 7380000000,
                    release_type: 'preliminary',
                    revenue_method: 'gaap',
                    ticker: 'BBWI',
                    time: '08:30:00',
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
                        benzinga_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A unique identifier assigned by Benzinga to the guidance record.',
                          }),
                        ),
                        company_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the company issuing guidance.',
                          }),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The ISO 4217 code representing the currency in which the company issued its guidance figures.',
                          }),
                        ),
                        date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The calendar date (formatted as YYYY-MM-DD) when the guidance was issued.',
                          }),
                        ),
                        eps_method: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
                          }),
                        ),
                        estimated_eps_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The analyst consensus EPS estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
                          }),
                        ),
                        estimated_revenue_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The analyst consensus revenue estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
                          }),
                        ),
                        fiscal_period: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The fiscal quarter to which the guidance applies, such as Q1, Q2, Q3, or Q4.',
                          }),
                        ),
                        fiscal_year: Schema.optionalKey(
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
                              description:
                                'The fiscal year corresponding to the period for which the guidance is issued.',
                            }),
                        ),
                        importance: Schema.optionalKey(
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
                              description:
                                'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
                            }),
                        ),
                        last_updated: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
                          }),
                        ),
                        max_eps_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The highest EPS value the company expects for the fiscal period if a range was provided.',
                          }),
                        ),
                        max_revenue_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The highest revenue figure the company expects for the fiscal period if a range was provided.',
                          }),
                        ),
                        min_eps_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The lowest EPS value the company expects for the fiscal period if a range was provided.',
                          }),
                        ),
                        min_revenue_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The lowest revenue figure the company expects for the fiscal period if a range was provided.',
                          }),
                        ),
                        notes: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Additional descriptive text or commentary provided about the guidance record.',
                          }),
                        ),
                        positioning: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Indicates how a particular guidance value is presented relative to other figures disclosed by the company. Possible values are 'primary' (the emphasized figure) and 'secondary' (a supporting or alternate figure)",
                          }),
                        ),
                        previous_max_eps_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The highest EPS value issued in a previous guidance record for the same fiscal period.',
                          }),
                        ),
                        previous_max_revenue_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The highest revenue value issued in a previous guidance record for the same fiscal period.',
                          }),
                        ),
                        previous_min_eps_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The lowest EPS value issued in a previous guidance record for the same fiscal period.',
                          }),
                        ),
                        previous_min_revenue_guidance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The lowest revenue value issued in a previous guidance record for the same fiscal period.',
                          }),
                        ),
                        release_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Indicates whether the guidance was issued as part of a scheduled earnings release ('official') or as an unscheduled update ('preliminary').",
                          }),
                        ),
                        revenue_method: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles) and adj (adjusted, non-GAAP).',
                          }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The stock symbol of the company issuing guidance.',
                          }),
                        ),
                        time: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The time of day the guidance was announced, in HH:mm:ss format.',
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
      tags: ['benzinga'],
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
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          positioning: Schema.optionalKey(Schema.String),
          'positioning.any_of': Schema.optionalKey(Schema.String),
          'positioning.gt': Schema.optionalKey(Schema.String),
          'positioning.gte': Schema.optionalKey(Schema.String),
          'positioning.lt': Schema.optionalKey(Schema.String),
          'positioning.lte': Schema.optionalKey(Schema.String),
          importance: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.any_of': Schema.optionalKey(Schema.String),
          'importance.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.any_of': Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
          fiscal_year: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.any_of': Schema.optionalKey(Schema.String),
          'fiscal_year.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fiscal_period: Schema.optionalKey(Schema.String),
          'fiscal_period.any_of': Schema.optionalKey(Schema.String),
          'fiscal_period.gt': Schema.optionalKey(Schema.String),
          'fiscal_period.gte': Schema.optionalKey(Schema.String),
          'fiscal_period.lt': Schema.optionalKey(Schema.String),
          'fiscal_period.lte': Schema.optionalKey(Schema.String),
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
  .get(
    '/benzinga/v1/ratings',
    describeRoute({
      description:
        'This table contains analyst ratings and price target data from investment firms, tracking rating changes (upgrades, downgrades, initiates coverage, etc.) and price target adjustments for publicly traded companies. Each record includes the analyst details, company information, current and previous ratings/targets, and metadata like timestamps and Benzinga identifiers.',
      operationId: 'get_benzinga_v1_ratings',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    adjusted_price_target: 15,
                    analyst: 'Alexander Potter',
                    benzinga_analyst_id: '58933b2043eaaa0001698f4a',
                    benzinga_calendar_url: 'https://www.benzinga.com/quote/RIVN/analyst-ratings',
                    benzinga_firm_id: '5e147c6b7da4190001b287b4',
                    benzinga_id: '682f29b0e5343b000100a619',
                    benzinga_news_url:
                      'https://www.benzinga.com/stock-articles/RIVN/analyst-ratings',
                    company_name: 'Rivian Automotive',
                    currency: 'USD',
                    date: '2025-05-22',
                    firm: 'Piper Sandler',
                    importance: 0,
                    last_updated: '2025-05-22T13:42:30Z',
                    previous_adjusted_price_target: 13,
                    previous_price_target: 13,
                    previous_rating: 'neutral',
                    price_percent_change: 15.38,
                    price_target: 15,
                    price_target_action: 'raises',
                    rating: 'neutral',
                    rating_action: 'maintains',
                    ticker: 'RIVN',
                    time: '09:42:08',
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
                        adjusted_price_target: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The current price target adjusted for stock splits and dividends.',
                          }),
                        ),
                        analyst: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The name of the individual analyst who issued the rating.',
                          }),
                        ),
                        benzinga_analyst_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for this analyst.',
                          }),
                        ),
                        benzinga_calendar_url: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A link to the Benzinga calendar page for this ticker',
                          }),
                        ),
                        benzinga_firm_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for this firm.',
                          }),
                        ),
                        benzinga_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The identifier used by Benzinga for this record.',
                          }),
                        ),
                        benzinga_news_url: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A link to the Benzinga articles page for this ticker',
                          }),
                        ),
                        company_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the company being rated.',
                          }),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The ISO 4217 currency code in which the price target is denominated.',
                          }),
                        ),
                        date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
                          }),
                        ),
                        firm: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The name of the research firm or investment bank issuing the rating.',
                          }),
                        ),
                        importance: Schema.optionalKey(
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
                              description:
                                'A subjective indicator of the importance of the earnings event, on a scale from 0 (lowest) to 5 (highest).',
                            }),
                        ),
                        last_updated: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
                          }),
                        ),
                        notes: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Additional context or commentary.',
                          }),
                        ),
                        previous_adjusted_price_target: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The previous price target adjusted for stock splits and dividends.',
                          }),
                        ),
                        previous_price_target: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The previous price target set by the analyst.',
                          }),
                        ),
                        previous_rating: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The previous rating set by the analyst.',
                          }),
                        ),
                        price_percent_change: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The percentage change in price target if price target and previous price target exists',
                          }),
                        ),
                        price_target: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The current price target set by the analyst.',
                          }),
                        ),
                        price_target_action: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description of the directional change in price target. Possible values include: raises, lowers, maintains, announces, sets.',
                          }),
                        ),
                        rating: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The current rating set by the analyst.',
                          }),
                        ),
                        rating_action: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
                          }),
                        ),
                        ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The stock symbol of the company being rated.',
                          }),
                        ),
                        time: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The time (formatted as 24-hour HH:MM:SS UTC) when the rating was issued.',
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
      tags: ['benzinga'],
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
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          importance: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
          rating_action: Schema.optionalKey(Schema.String),
          'rating_action.any_of': Schema.optionalKey(Schema.String),
          'rating_action.gt': Schema.optionalKey(Schema.String),
          'rating_action.gte': Schema.optionalKey(Schema.String),
          'rating_action.lt': Schema.optionalKey(Schema.String),
          'rating_action.lte': Schema.optionalKey(Schema.String),
          price_target_action: Schema.optionalKey(Schema.String),
          'price_target_action.any_of': Schema.optionalKey(Schema.String),
          'price_target_action.gt': Schema.optionalKey(Schema.String),
          'price_target_action.gte': Schema.optionalKey(Schema.String),
          'price_target_action.lt': Schema.optionalKey(Schema.String),
          'price_target_action.lte': Schema.optionalKey(Schema.String),
          benzinga_id: Schema.optionalKey(Schema.String),
          'benzinga_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_id.lte': Schema.optionalKey(Schema.String),
          benzinga_analyst_id: Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.lte': Schema.optionalKey(Schema.String),
          benzinga_firm_id: Schema.optionalKey(Schema.String),
          'benzinga_firm_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('last_updated.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v2/news',
    describeRoute({
      description:
        'A comprehensive news article database from Benzinga, containing detailed information about financial news articles including metadata, content, and associated financial information.',
      operationId: 'get_benzinga_v2_news',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    author: 'Adam Eckert',
                    benzinga_id: 39046904,
                    body: '<p><strong>CAVA Group Inc</strong> (NYSE:<a class="ticker" href="https://www.benzinga.com/stock/CAVA#NYSE">CAVA</a>) reported financial results for the first quarter of fiscal 2024 after market close on Tuesday. Here&#8217;s a look at the <a href="https://www.benzinga.com/pressreleases/24/05/b39046606/cava-group-reports-first-quarter-2024-results">key metrics from the quarter</a>.</p>',
                    channels: ['earnings', 'news', 'restaurants', 'after-hours center', 'movers'],
                    images: [
                      'https://cdn.benzinga.com/files/imagecache/250x187xUP/images/story/2024/05/28/CAVA-group.jpeg',
                      'https://cdn.benzinga.com/files/imagecache/1024x768xUP/images/story/2024/05/28/CAVA-group.jpeg',
                      'https://cdn.benzinga.com/files/imagecache/2048x1536xUP/images/story/2024/05/28/CAVA-group.jpeg',
                    ],
                    last_updated: '2024-05-28T20:27:42Z',
                    published: '2024-05-28T20:27:41Z',
                    tags: ["why it's moving"],
                    teaser:
                      'Cava&#39;s first-quarter revenue increased 30.3% year-over-year to $256.3 million, which beat the consensus estimate of $245.935 million, according to Benzinga Pro.',
                    tickers: ['CAVA'],
                    title:
                      'Cava Group Q1 Earnings: Revenue Beat, EPS Beat, Guidance Raise, Continued Investments In Scalable Infrastructure And More',
                    url: 'https://www.benzinga.com/news/earnings/24/05/39046904/cava-group-q1-earnings-revenue-beat-eps-beat-guidance-raise-continued-investments-in-scalable-infra',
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
                        author: Schema.String.annotate({
                          description:
                            'The name of the journalist or entity that authored the news article.',
                        }),
                        benzinga_id: Schema.Union([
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
                            description: 'The identifier used by Benzinga for this record.',
                          }),
                        body: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The full text content of the news article.',
                          }),
                        ),
                        channels: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              "A list of categories or topics that the article belongs to (e.g., 'News', 'Price Target').",
                          }),
                        ),
                        images: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'A list of images associated with the article.',
                          }),
                        ),
                        last_updated: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The timestamp (formatted as an ISO 8601 timestamp) when the news article was last updated in the system.',
                        }),
                        published: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The timestamp (formatted as an ISO 8601 timestamp) when the news article was originally published.',
                        }),
                        tags: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'A list of tags that describe the themes or content of the article.',
                          }),
                        ),
                        teaser: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A short summary or lead-in to the news article's content.",
                          }),
                        ),
                        tickers: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'A list of stock or crypto tickers mentioned in the article.',
                          }),
                        ),
                        title: Schema.String.annotate({
                          description: 'The headline of the news article.',
                        }),
                        url: Schema.String.annotate({
                          description: 'The direct link to the source of the news article.',
                        }),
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
      tags: ['benzinga'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          published: Schema.optionalKey(Schema.String),
          'published.gt': Schema.optionalKey(Schema.String),
          'published.gte': Schema.optionalKey(Schema.String),
          'published.lt': Schema.optionalKey(Schema.String),
          'published.lte': Schema.optionalKey(Schema.String),
          channels: Schema.optionalKey(Schema.String),
          'channels.all_of': Schema.optionalKey(Schema.String),
          'channels.any_of': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          'tags.all_of': Schema.optionalKey(Schema.String),
          'tags.any_of': Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          'author.any_of': Schema.optionalKey(Schema.String),
          'author.gt': Schema.optionalKey(Schema.String),
          'author.gte': Schema.optionalKey(Schema.String),
          'author.lt': Schema.optionalKey(Schema.String),
          'author.lte': Schema.optionalKey(Schema.String),
          stocks: Schema.optionalKey(Schema.String),
          'stocks.all_of': Schema.optionalKey(Schema.String),
          'stocks.any_of': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('published.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
