import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                        benzinga_firm_id: z
                          .string()
                          .meta({
                            description: 'The identifier used by Benzinga for the firm record.',
                          })
                          .exactOptional(),
                        benzinga_id: z
                          .string()
                          .meta({ description: 'The identifier used by Benzinga for this record.' })
                          .exactOptional(),
                        benzinga_rating_id: z
                          .string()
                          .meta({
                            description: 'The identifier used by Benzinga for the rating record.',
                          })
                          .exactOptional(),
                        company_name: z
                          .string()
                          .meta({ description: 'The name of the company being rated.' })
                          .exactOptional(),
                        date: z
                          .string()
                          .meta({
                            description:
                              'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
                          })
                          .exactOptional(),
                        firm: z
                          .string()
                          .meta({
                            description:
                              'The name of the research firm or investment bank issuing the rating.',
                          })
                          .exactOptional(),
                        insight: z
                          .string()
                          .meta({
                            description:
                              'Narrative commentary or reasoning provided by the analyst or firm to explain the rating or price target.',
                          })
                          .exactOptional(),
                        last_updated: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
                          })
                          .exactOptional(),
                        price_target: z
                          .number()
                          .meta({ description: 'The current price target set by the analyst.' })
                          .exactOptional(),
                        rating: z
                          .string()
                          .meta({ description: 'The current rating set by the analyst.' })
                          .exactOptional(),
                        rating_action: z
                          .string()
                          .meta({
                            description:
                              "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
                          })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({ description: 'The stock symbol of the company being rated.' })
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
      tags: ['benzinga'],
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
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        firm: z.string().exactOptional(),
        'firm.any_of': z.string().exactOptional(),
        'firm.gt': z.string().exactOptional(),
        'firm.gte': z.string().exactOptional(),
        'firm.lt': z.string().exactOptional(),
        'firm.lte': z.string().exactOptional(),
        rating_action: z.string().exactOptional(),
        'rating_action.any_of': z.string().exactOptional(),
        'rating_action.gt': z.string().exactOptional(),
        'rating_action.gte': z.string().exactOptional(),
        'rating_action.lt': z.string().exactOptional(),
        'rating_action.lte': z.string().exactOptional(),
        benzinga_firm_id: z.string().exactOptional(),
        'benzinga_firm_id.any_of': z.string().exactOptional(),
        'benzinga_firm_id.gt': z.string().exactOptional(),
        'benzinga_firm_id.gte': z.string().exactOptional(),
        'benzinga_firm_id.lt': z.string().exactOptional(),
        'benzinga_firm_id.lte': z.string().exactOptional(),
        benzinga_rating_id: z.string().exactOptional(),
        'benzinga_rating_id.any_of': z.string().exactOptional(),
        'benzinga_rating_id.gt': z.string().exactOptional(),
        'benzinga_rating_id.gte': z.string().exactOptional(),
        'benzinga_rating_id.lt': z.string().exactOptional(),
        'benzinga_rating_id.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('last_updated.desc').exactOptional(),
      }),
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
                        benzinga_firm_id: z
                          .string()
                          .meta({
                            description:
                              'The unique identifier assigned by Benzinga to the research firm or investment bank.',
                          })
                          .exactOptional(),
                        benzinga_id: z
                          .string()
                          .meta({ description: 'The identifier used by Benzinga for this record.' })
                          .exactOptional(),
                        firm_name: z
                          .string()
                          .meta({
                            description:
                              'The name of the research firm or investment bank issuing the ratings.',
                          })
                          .exactOptional(),
                        full_name: z
                          .string()
                          .meta({
                            description:
                              'The full name of the analyst associated with the ratings.',
                          })
                          .exactOptional(),
                        last_updated: z
                          .string()
                          .meta({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the analyst record was last updated in the system.',
                          })
                          .exactOptional(),
                        overall_avg_return: z
                          .number()
                          .meta({
                            description:
                              'The average percent price difference per rating since the date of recommendation.',
                          })
                          .exactOptional(),
                        overall_avg_return_percentile: z
                          .number()
                          .meta({
                            description:
                              "The analyst's percentile rank based on average return, relative to other analysts.",
                          })
                          .exactOptional(),
                        overall_success_rate: z
                          .number()
                          .meta({
                            description:
                              'The percentage of gain/loss ratings that resulted in a gain overall.',
                          })
                          .exactOptional(),
                        smart_score: z
                          .number()
                          .meta({
                            description:
                              'A weighted average of the total_ratings_percentile, overall_avg_return_percentile, and overall_success_rate.',
                          })
                          .exactOptional(),
                        total_ratings: z
                          .number()
                          .meta({
                            description:
                              'The total number of ratings issued by the analyst included in the performance calculation.',
                          })
                          .exactOptional(),
                        total_ratings_percentile: z
                          .number()
                          .meta({
                            description:
                              "The analyst's percentile rank based on the total number of ratings issued, relative to other analysts.",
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
      tags: ['benzinga'],
    }),
    validator(
      'query',
      z.object({
        benzinga_id: z.string().exactOptional(),
        'benzinga_id.any_of': z.string().exactOptional(),
        'benzinga_id.gt': z.string().exactOptional(),
        'benzinga_id.gte': z.string().exactOptional(),
        'benzinga_id.lt': z.string().exactOptional(),
        'benzinga_id.lte': z.string().exactOptional(),
        benzinga_firm_id: z.string().exactOptional(),
        'benzinga_firm_id.any_of': z.string().exactOptional(),
        'benzinga_firm_id.gt': z.string().exactOptional(),
        'benzinga_firm_id.gte': z.string().exactOptional(),
        'benzinga_firm_id.lt': z.string().exactOptional(),
        'benzinga_firm_id.lte': z.string().exactOptional(),
        firm_name: z.string().exactOptional(),
        'firm_name.any_of': z.string().exactOptional(),
        'firm_name.gt': z.string().exactOptional(),
        'firm_name.gte': z.string().exactOptional(),
        'firm_name.lt': z.string().exactOptional(),
        'firm_name.lte': z.string().exactOptional(),
        full_name: z.string().exactOptional(),
        'full_name.any_of': z.string().exactOptional(),
        'full_name.gt': z.string().exactOptional(),
        'full_name.gte': z.string().exactOptional(),
        'full_name.lt': z.string().exactOptional(),
        'full_name.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('full_name.asc').exactOptional(),
      }),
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
                        bear_case: z
                          .string()
                          .meta({
                            description:
                              'A concise summary of the bearish investment thesis, highlighting potential risks, challenges, and reasons why the stock could decline in value.',
                          })
                          .exactOptional(),
                        benzinga_id: z
                          .string()
                          .meta({
                            description:
                              'The unique identifier used by Benzinga for this bull/bear case record.',
                          })
                          .exactOptional(),
                        bull_case: z
                          .string()
                          .meta({
                            description:
                              'A concise summary of the bullish investment thesis, highlighting positive aspects, growth opportunities, and reasons why the stock could appreciate in value.',
                          })
                          .exactOptional(),
                        last_updated: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the bull/bear case was last updated in the system.',
                          })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({
                            description:
                              'The stock ticker symbol for the company associated with the bull and bear case summaries.',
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
      tags: ['benzinga'],
    }),
    validator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        benzinga_id: z.string().exactOptional(),
        'benzinga_id.any_of': z.string().exactOptional(),
        'benzinga_id.gt': z.string().exactOptional(),
        'benzinga_id.gte': z.string().exactOptional(),
        'benzinga_id.lt': z.string().exactOptional(),
        'benzinga_id.lte': z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('ticker.desc').exactOptional(),
      }),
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
                        buy_ratings: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: "The count of 'Buy' ratings from contributing analysts.",
                          }),
                        consensus_price_target: z
                          .number()
                          .meta({
                            description:
                              'The average price target across all analysts, rounded to 2 decimal places.',
                          })
                          .exactOptional(),
                        consensus_rating: z
                          .string()
                          .meta({
                            description:
                              "The overall rating category determined by the average consensus weight. Possible values: 'strong_buy', 'buy', 'hold', 'sell', 'strong_sell'.",
                          })
                          .exactOptional(),
                        consensus_rating_value: z
                          .number()
                          .meta({
                            description:
                              'The numerical average of all consensus weights, rounded to 2 decimal places. Scale ranges from 1 (Strong Sell) to 5 (Strong Buy).',
                          })
                          .exactOptional(),
                        high_price_target: z
                          .number()
                          .meta({
                            description:
                              'The highest price target among all contributing analysts.',
                          })
                          .exactOptional(),
                        hold_ratings: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: "The count of 'Hold' ratings from contributing analysts.",
                          }),
                        low_price_target: z
                          .number()
                          .meta({
                            description: 'The lowest price target among all contributing analysts.',
                          })
                          .exactOptional(),
                        price_target_contributors: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The number of unique analysts contributing price targets.',
                          }),
                        ratings_contributors: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The number of unique analysts contributing to the overall ratings consensus.',
                          }),
                        sell_ratings: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: "The count of 'Sell' ratings from contributing analysts.",
                          }),
                        strong_buy_ratings: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              "The count of 'Strong Buy' ratings from contributing analysts.",
                          }),
                        strong_sell_ratings: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              "The count of 'Strong Sell' ratings from contributing analysts.",
                          }),
                        ticker: z
                          .string()
                          .meta({ description: 'The requested ticker.' })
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
      tags: ['benzinga'],
    }),
    validator('param', z.object({ ticker: z.string() })),
    validator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        'date.any_of': z.string().exactOptional(),
        'date.gt': z.string().exactOptional(),
        'date.gte': z.string().exactOptional(),
        'date.lt': z.string().exactOptional(),
        'date.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
      }),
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
                        actual_eps: z
                          .number()
                          .meta({
                            description:
                              'The actual earnings per share (EPS) reported by the company for the given period.',
                          })
                          .exactOptional(),
                        actual_revenue: z
                          .number()
                          .meta({
                            description:
                              'The actual revenue reported by the company for the given fiscal period.',
                          })
                          .exactOptional(),
                        benzinga_id: z
                          .string()
                          .meta({ description: 'The identifier used by Benzinga for this record.' })
                          .exactOptional(),
                        company_name: z
                          .string()
                          .meta({ description: 'The name of the company releasing earnings.' })
                          .exactOptional(),
                        currency: z
                          .string()
                          .meta({
                            description:
                              'The ISO 4217 currency code indicating the denomination in which the figures are reported.',
                          })
                          .exactOptional(),
                        date: z
                          .string()
                          .meta({
                            description:
                              'The calendar date (formatted as YYYY-MM-DD) when the earnings are scheduled or were reported.',
                          })
                          .exactOptional(),
                        date_status: z
                          .string()
                          .meta({
                            description:
                              'Indicates whether the date of the earnings report has been confirmed. Possible values include: projected, confirmed.',
                          })
                          .exactOptional(),
                        eps_method: z
                          .string()
                          .meta({
                            description:
                              'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
                          })
                          .exactOptional(),
                        eps_surprise: z
                          .number()
                          .meta({
                            description: 'The difference between the actual and estimated EPS.',
                          })
                          .exactOptional(),
                        eps_surprise_percent: z
                          .number()
                          .meta({
                            description:
                              'The EPS surprise relative to the estimate, as a decimal fraction (0.75 = 75%), calculated as eps_surprise divided by the absolute value of estimated_eps. Positive is a beat and negative a miss, even when the estimate is negative. When the estimate is 0 the value is 1 or -1, and estimates near 0 give very large values.',
                          })
                          .exactOptional(),
                        estimated_eps: z
                          .number()
                          .meta({
                            description:
                              'The analyst consensus estimate for earnings per share (EPS) for the given period.',
                          })
                          .exactOptional(),
                        estimated_revenue: z
                          .number()
                          .meta({
                            description:
                              "The analyst consensus estimate for the company's revenue in the given period.",
                          })
                          .exactOptional(),
                        fiscal_period: z
                          .string()
                          .meta({
                            description:
                              'The fiscal period for which the earnings are reported. Examples include: Q1, Q2, H1, FY.',
                          })
                          .exactOptional(),
                        fiscal_year: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The fiscal year in which the earnings period falls.',
                          })
                          .exactOptional(),
                        importance: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
                          })
                          .exactOptional(),
                        last_updated: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
                          })
                          .exactOptional(),
                        notes: z
                          .string()
                          .meta({
                            description:
                              'Additional context, commentary, or clarifying notes related to the earnings event.',
                          })
                          .exactOptional(),
                        previous_eps: z
                          .number()
                          .meta({
                            description:
                              "The company's reported earnings per share (EPS) for the previous comparable period.",
                          })
                          .exactOptional(),
                        previous_revenue: z
                          .number()
                          .meta({
                            description:
                              "The company's revenue for the previous comparable fiscal period.",
                          })
                          .exactOptional(),
                        revenue_method: z
                          .string()
                          .meta({
                            description:
                              'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), adj (adjusted, non-GAAP figures that exclude certain items like one-time charges or divestitures), and rental (revenue specifically derived from rental operations, typically used by REITs, leasing companies, or businesses with a rental-based model).',
                          })
                          .exactOptional(),
                        revenue_surprise: z
                          .number()
                          .meta({
                            description: 'The difference between the actual and estimated revenue.',
                          })
                          .exactOptional(),
                        revenue_surprise_percent: z
                          .number()
                          .meta({
                            description:
                              'The revenue surprise relative to the estimate, as a decimal fraction (0.126 = 12.6%), calculated as revenue_surprise divided by the absolute value of estimated_revenue. Positive is a beat and negative a miss.',
                          })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({
                            description: 'The stock symbol of the company reporting earnings.',
                          })
                          .exactOptional(),
                        time: z
                          .string()
                          .meta({
                            description:
                              'The time (formatted as 24-hour HH:MM:SS EST) when the earnings are scheduled or were reported.',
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
      tags: ['benzinga'],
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
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.any_of': z.string().exactOptional(),
        'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.any_of': z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        date_status: z.string().exactOptional(),
        'date_status.any_of': z.string().exactOptional(),
        'date_status.gt': z.string().exactOptional(),
        'date_status.gte': z.string().exactOptional(),
        'date_status.lt': z.string().exactOptional(),
        'date_status.lte': z.string().exactOptional(),
        eps_surprise_percent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'eps_surprise_percent.any_of': z.string().exactOptional(),
        'eps_surprise_percent.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'eps_surprise_percent.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'eps_surprise_percent.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'eps_surprise_percent.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        revenue_surprise_percent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'revenue_surprise_percent.any_of': z.string().exactOptional(),
        'revenue_surprise_percent.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'revenue_surprise_percent.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'revenue_surprise_percent.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'revenue_surprise_percent.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.any_of': z.string().exactOptional(),
        'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fiscal_period: z.string().exactOptional(),
        'fiscal_period.any_of': z.string().exactOptional(),
        'fiscal_period.gt': z.string().exactOptional(),
        'fiscal_period.gte': z.string().exactOptional(),
        'fiscal_period.lt': z.string().exactOptional(),
        'fiscal_period.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('last_updated.desc').exactOptional(),
      }),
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
                        benzinga_id: z
                          .string()
                          .meta({ description: 'The identifier used by Benzinga for this record.' })
                          .exactOptional(),
                        currency: z
                          .string()
                          .meta({
                            description:
                              'Primary currency used by the financial firm, with some entries having null values.',
                          })
                          .exactOptional(),
                        last_updated: z
                          .string()
                          .meta({
                            description:
                              "Timestamp indicating when the firm's information was last modified or verified in the database.",
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description:
                              'The name of a research firm or investment bank which issues ratings.',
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
      tags: ['benzinga'],
    }),
    validator(
      'query',
      z.object({
        benzinga_id: z.string().exactOptional(),
        'benzinga_id.any_of': z.string().exactOptional(),
        'benzinga_id.gt': z.string().exactOptional(),
        'benzinga_id.gte': z.string().exactOptional(),
        'benzinga_id.lt': z.string().exactOptional(),
        'benzinga_id.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('name.asc').exactOptional(),
      }),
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
                        benzinga_id: z
                          .string()
                          .meta({
                            description:
                              'A unique identifier assigned by Benzinga to the guidance record.',
                          })
                          .exactOptional(),
                        company_name: z
                          .string()
                          .meta({ description: 'The name of the company issuing guidance.' })
                          .exactOptional(),
                        currency: z
                          .string()
                          .meta({
                            description:
                              'The ISO 4217 code representing the currency in which the company issued its guidance figures.',
                          })
                          .exactOptional(),
                        date: z
                          .string()
                          .meta({
                            description:
                              'The calendar date (formatted as YYYY-MM-DD) when the guidance was issued.',
                          })
                          .exactOptional(),
                        eps_method: z
                          .string()
                          .meta({
                            description:
                              'The methodology of the EPS figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles), ffo (Funds From Operations, a non-GAAP metric commonly used to assess the operating performance of REITs), and adj (adjusted, non-GAAP).',
                          })
                          .exactOptional(),
                        estimated_eps_guidance: z
                          .number()
                          .meta({
                            description:
                              "The analyst consensus EPS estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
                          })
                          .exactOptional(),
                        estimated_revenue_guidance: z
                          .number()
                          .meta({
                            description:
                              "The analyst consensus revenue estimate at the time the company issued its guidance. This can sit above, below, or in line with the company's issued range.",
                          })
                          .exactOptional(),
                        fiscal_period: z
                          .string()
                          .meta({
                            description:
                              'The fiscal quarter to which the guidance applies, such as Q1, Q2, Q3, or Q4.',
                          })
                          .exactOptional(),
                        fiscal_year: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The fiscal year corresponding to the period for which the guidance is issued.',
                          })
                          .exactOptional(),
                        importance: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'A subjective indicator of the importance of the event, on a scale from 0 (lowest) to 5 (highest).',
                          })
                          .exactOptional(),
                        last_updated: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the record was last updated in the system.',
                          })
                          .exactOptional(),
                        max_eps_guidance: z
                          .number()
                          .meta({
                            description:
                              'The highest EPS value the company expects for the fiscal period if a range was provided.',
                          })
                          .exactOptional(),
                        max_revenue_guidance: z
                          .number()
                          .meta({
                            description:
                              'The highest revenue figure the company expects for the fiscal period if a range was provided.',
                          })
                          .exactOptional(),
                        min_eps_guidance: z
                          .number()
                          .meta({
                            description:
                              'The lowest EPS value the company expects for the fiscal period if a range was provided.',
                          })
                          .exactOptional(),
                        min_revenue_guidance: z
                          .number()
                          .meta({
                            description:
                              'The lowest revenue figure the company expects for the fiscal period if a range was provided.',
                          })
                          .exactOptional(),
                        notes: z
                          .string()
                          .meta({
                            description:
                              'Additional descriptive text or commentary provided about the guidance record.',
                          })
                          .exactOptional(),
                        positioning: z
                          .string()
                          .meta({
                            description:
                              "Indicates how a particular guidance value is presented relative to other figures disclosed by the company. Possible values are 'primary' (the emphasized figure) and 'secondary' (a supporting or alternate figure)",
                          })
                          .exactOptional(),
                        previous_max_eps_guidance: z
                          .number()
                          .meta({
                            description:
                              'The highest EPS value issued in a previous guidance record for the same fiscal period.',
                          })
                          .exactOptional(),
                        previous_max_revenue_guidance: z
                          .number()
                          .meta({
                            description:
                              'The highest revenue value issued in a previous guidance record for the same fiscal period.',
                          })
                          .exactOptional(),
                        previous_min_eps_guidance: z
                          .number()
                          .meta({
                            description:
                              'The lowest EPS value issued in a previous guidance record for the same fiscal period.',
                          })
                          .exactOptional(),
                        previous_min_revenue_guidance: z
                          .number()
                          .meta({
                            description:
                              'The lowest revenue value issued in a previous guidance record for the same fiscal period.',
                          })
                          .exactOptional(),
                        release_type: z
                          .string()
                          .meta({
                            description:
                              "Indicates whether the guidance was issued as part of a scheduled earnings release ('official') or as an unscheduled update ('preliminary').",
                          })
                          .exactOptional(),
                        revenue_method: z
                          .string()
                          .meta({
                            description:
                              'The methodology of the revenue figure. Possible values are gaap (standardized financials under Generally Accepted Accounting Principles) and adj (adjusted, non-GAAP).',
                          })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({
                            description: 'The stock symbol of the company issuing guidance.',
                          })
                          .exactOptional(),
                        time: z
                          .string()
                          .meta({
                            description:
                              'The time of day the guidance was announced, in HH:mm:ss format.',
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
      tags: ['benzinga'],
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
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        positioning: z.string().exactOptional(),
        'positioning.any_of': z.string().exactOptional(),
        'positioning.gt': z.string().exactOptional(),
        'positioning.gte': z.string().exactOptional(),
        'positioning.lt': z.string().exactOptional(),
        'positioning.lte': z.string().exactOptional(),
        importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.any_of': z.string().exactOptional(),
        'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.any_of': z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.any_of': z.string().exactOptional(),
        'fiscal_year.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'fiscal_year.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fiscal_period: z.string().exactOptional(),
        'fiscal_period.any_of': z.string().exactOptional(),
        'fiscal_period.gt': z.string().exactOptional(),
        'fiscal_period.gte': z.string().exactOptional(),
        'fiscal_period.lt': z.string().exactOptional(),
        'fiscal_period.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('date.desc').exactOptional(),
      }),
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
                        adjusted_price_target: z
                          .number()
                          .meta({
                            description:
                              'The current price target adjusted for stock splits and dividends.',
                          })
                          .exactOptional(),
                        analyst: z
                          .string()
                          .meta({
                            description:
                              'The name of the individual analyst who issued the rating.',
                          })
                          .exactOptional(),
                        benzinga_analyst_id: z
                          .string()
                          .meta({
                            description: 'The identifier used by Benzinga for this analyst.',
                          })
                          .exactOptional(),
                        benzinga_calendar_url: z
                          .string()
                          .meta({
                            description: 'A link to the Benzinga calendar page for this ticker',
                          })
                          .exactOptional(),
                        benzinga_firm_id: z
                          .string()
                          .meta({ description: 'The identifier used by Benzinga for this firm.' })
                          .exactOptional(),
                        benzinga_id: z
                          .string()
                          .meta({ description: 'The identifier used by Benzinga for this record.' })
                          .exactOptional(),
                        benzinga_news_url: z
                          .string()
                          .meta({
                            description: 'A link to the Benzinga articles page for this ticker',
                          })
                          .exactOptional(),
                        company_name: z
                          .string()
                          .meta({ description: 'The name of the company being rated.' })
                          .exactOptional(),
                        currency: z
                          .string()
                          .meta({
                            description:
                              'The ISO 4217 currency code in which the price target is denominated.',
                          })
                          .exactOptional(),
                        date: z
                          .string()
                          .meta({
                            description:
                              'The calendar date (formatted as YYYY-MM-DD) when the rating was issued.',
                          })
                          .exactOptional(),
                        firm: z
                          .string()
                          .meta({
                            description:
                              'The name of the research firm or investment bank issuing the rating.',
                          })
                          .exactOptional(),
                        importance: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'A subjective indicator of the importance of the earnings event, on a scale from 0 (lowest) to 5 (highest).',
                          })
                          .exactOptional(),
                        last_updated: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the rating was last updated in the system.',
                          })
                          .exactOptional(),
                        notes: z
                          .string()
                          .meta({ description: 'Additional context or commentary.' })
                          .exactOptional(),
                        previous_adjusted_price_target: z
                          .number()
                          .meta({
                            description:
                              'The previous price target adjusted for stock splits and dividends.',
                          })
                          .exactOptional(),
                        previous_price_target: z
                          .number()
                          .meta({ description: 'The previous price target set by the analyst.' })
                          .exactOptional(),
                        previous_rating: z
                          .string()
                          .meta({ description: 'The previous rating set by the analyst.' })
                          .exactOptional(),
                        price_percent_change: z
                          .number()
                          .meta({
                            description:
                              'The percentage change in price target if price target and previous price target exists',
                          })
                          .exactOptional(),
                        price_target: z
                          .number()
                          .meta({ description: 'The current price target set by the analyst.' })
                          .exactOptional(),
                        price_target_action: z
                          .string()
                          .meta({
                            description:
                              'The description of the directional change in price target. Possible values include: raises, lowers, maintains, announces, sets.',
                          })
                          .exactOptional(),
                        rating: z
                          .string()
                          .meta({ description: 'The current rating set by the analyst.' })
                          .exactOptional(),
                        rating_action: z
                          .string()
                          .meta({
                            description:
                              "The description of the change in rating from the firm's last rating. Possible values include: downgrades, maintains, reinstates, reiterates, upgrades, assumes, initiates_coverage_on, terminates_coverage_on, removes, suspends, firm_dissolved.",
                          })
                          .exactOptional(),
                        ticker: z
                          .string()
                          .meta({ description: 'The stock symbol of the company being rated.' })
                          .exactOptional(),
                        time: z
                          .string()
                          .meta({
                            description:
                              'The time (formatted as 24-hour HH:MM:SS UTC) when the rating was issued.',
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
      tags: ['benzinga'],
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
        ticker: z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        importance: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.gt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.gte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lt': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'importance.lte': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        last_updated: z.string().exactOptional(),
        'last_updated.gt': z.string().exactOptional(),
        'last_updated.gte': z.string().exactOptional(),
        'last_updated.lt': z.string().exactOptional(),
        'last_updated.lte': z.string().exactOptional(),
        rating_action: z.string().exactOptional(),
        'rating_action.any_of': z.string().exactOptional(),
        'rating_action.gt': z.string().exactOptional(),
        'rating_action.gte': z.string().exactOptional(),
        'rating_action.lt': z.string().exactOptional(),
        'rating_action.lte': z.string().exactOptional(),
        price_target_action: z.string().exactOptional(),
        'price_target_action.any_of': z.string().exactOptional(),
        'price_target_action.gt': z.string().exactOptional(),
        'price_target_action.gte': z.string().exactOptional(),
        'price_target_action.lt': z.string().exactOptional(),
        'price_target_action.lte': z.string().exactOptional(),
        benzinga_id: z.string().exactOptional(),
        'benzinga_id.any_of': z.string().exactOptional(),
        'benzinga_id.gt': z.string().exactOptional(),
        'benzinga_id.gte': z.string().exactOptional(),
        'benzinga_id.lt': z.string().exactOptional(),
        'benzinga_id.lte': z.string().exactOptional(),
        benzinga_analyst_id: z.string().exactOptional(),
        'benzinga_analyst_id.any_of': z.string().exactOptional(),
        'benzinga_analyst_id.gt': z.string().exactOptional(),
        'benzinga_analyst_id.gte': z.string().exactOptional(),
        'benzinga_analyst_id.lt': z.string().exactOptional(),
        'benzinga_analyst_id.lte': z.string().exactOptional(),
        benzinga_firm_id: z.string().exactOptional(),
        'benzinga_firm_id.any_of': z.string().exactOptional(),
        'benzinga_firm_id.gt': z.string().exactOptional(),
        'benzinga_firm_id.gte': z.string().exactOptional(),
        'benzinga_firm_id.lt': z.string().exactOptional(),
        'benzinga_firm_id.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('last_updated.desc').exactOptional(),
      }),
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
                        author: z
                          .string()
                          .meta({
                            description:
                              'The name of the journalist or entity that authored the news article.',
                          }),
                        benzinga_id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'The identifier used by Benzinga for this record.',
                          }),
                        body: z
                          .string()
                          .meta({ description: 'The full text content of the news article.' })
                          .exactOptional(),
                        channels: z
                          .array(z.string())
                          .meta({
                            description:
                              "A list of categories or topics that the article belongs to (e.g., 'News', 'Price Target').",
                          })
                          .exactOptional(),
                        images: z
                          .array(z.string())
                          .meta({ description: 'A list of images associated with the article.' })
                          .exactOptional(),
                        last_updated: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the news article was last updated in the system.',
                          }),
                        published: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp (formatted as an ISO 8601 timestamp) when the news article was originally published.',
                          }),
                        tags: z
                          .array(z.string())
                          .meta({
                            description:
                              'A list of tags that describe the themes or content of the article.',
                          })
                          .exactOptional(),
                        teaser: z
                          .string()
                          .meta({
                            description:
                              "A short summary or lead-in to the news article's content.",
                          })
                          .exactOptional(),
                        tickers: z
                          .array(z.string())
                          .meta({
                            description:
                              'A list of stock or crypto tickers mentioned in the article.',
                          })
                          .exactOptional(),
                        title: z
                          .string()
                          .meta({ description: 'The headline of the news article.' }),
                        url: z
                          .string()
                          .meta({
                            description: 'The direct link to the source of the news article.',
                          }),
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
      tags: ['benzinga'],
    }),
    validator(
      'query',
      z.object({
        published: z.string().exactOptional(),
        'published.gt': z.string().exactOptional(),
        'published.gte': z.string().exactOptional(),
        'published.lt': z.string().exactOptional(),
        'published.lte': z.string().exactOptional(),
        channels: z.string().exactOptional(),
        'channels.all_of': z.string().exactOptional(),
        'channels.any_of': z.string().exactOptional(),
        tags: z.string().exactOptional(),
        'tags.all_of': z.string().exactOptional(),
        'tags.any_of': z.string().exactOptional(),
        author: z.string().exactOptional(),
        'author.any_of': z.string().exactOptional(),
        'author.gt': z.string().exactOptional(),
        'author.gte': z.string().exactOptional(),
        'author.lt': z.string().exactOptional(),
        'author.lte': z.string().exactOptional(),
        stocks: z.string().exactOptional(),
        'stocks.all_of': z.string().exactOptional(),
        'stocks.any_of': z.string().exactOptional(),
        tickers: z.string().exactOptional(),
        'tickers.all_of': z.string().exactOptional(),
        'tickers.any_of': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('published.desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
