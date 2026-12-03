import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const etfGlobalHandler = new Hono()
  .get(
    '/etf-global/v1/analytics',
    describeRoute({
      description:
        'ETF Global analytics data containing risk scores, reward metrics, and quantitative analysis for ETF composite tickers.',
      operationId: 'get_etf-global_v1_analytics',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    composite_ticker: 'SPY',
                    effective_date: '2025-09-19',
                    processed_date: '2025-09-19',
                    quant_composite_behavioral: 67.1535,
                    quant_composite_fundamental: 1.2,
                    quant_composite_global: 52.9,
                    quant_composite_quality: 75.9,
                    quant_composite_sentiment: 54.6,
                    quant_composite_technical: 79.7,
                    quant_fundamental_div: 4.7,
                    quant_fundamental_pb: 0,
                    quant_fundamental_pcf: 0,
                    quant_fundamental_pe: 0,
                    quant_global_country: 85.4,
                    quant_global_sector: 20.4,
                    quant_grade: 'D',
                    quant_quality_diversification: 29.3,
                    quant_quality_firm: 98.3,
                    quant_quality_liquidity: 100,
                    quant_sentiment_iv: 23,
                    quant_sentiment_pc: 88.9,
                    quant_sentiment_si: 51.6,
                    quant_technical_it: 79,
                    quant_technical_lt: 78.7,
                    quant_technical_st: 83.1,
                    quant_total_score: 40.2,
                    reward_score: 3.12,
                    risk_country: 1.46,
                    risk_deviation: 7.68,
                    risk_efficiency: 1.85,
                    risk_liquidity: 2.5,
                    risk_structure: 2.37,
                    risk_total_score: 9.22,
                    risk_volatility: 4.66,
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
                        composite_ticker: z
                          .string()
                          .meta({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          })
                          .exactOptional(),
                        effective_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          })
                          .exactOptional(),
                        processed_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          })
                          .exactOptional(),
                        quant_composite_behavioral: z
                          .number()
                          .meta({
                            description:
                              'Behavioral analysis score measuring investor psychology and market behavior patterns.',
                          })
                          .exactOptional(),
                        quant_composite_fundamental: z
                          .number()
                          .meta({
                            description:
                              'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
                          })
                          .exactOptional(),
                        quant_composite_global: z
                          .number()
                          .meta({
                            description:
                              'Overall global theme score combining sector and country analysis for macro investment views.',
                          })
                          .exactOptional(),
                        quant_composite_quality: z
                          .number()
                          .meta({
                            description:
                              'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
                          })
                          .exactOptional(),
                        quant_composite_sentiment: z
                          .number()
                          .meta({
                            description:
                              'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
                          })
                          .exactOptional(),
                        quant_composite_technical: z
                          .number()
                          .meta({
                            description:
                              'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
                          })
                          .exactOptional(),
                        quant_fundamental_div: z
                          .number()
                          .meta({
                            description:
                              "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
                          })
                          .exactOptional(),
                        quant_fundamental_pb: z
                          .number()
                          .meta({
                            description:
                              "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
                          })
                          .exactOptional(),
                        quant_fundamental_pcf: z
                          .number()
                          .meta({
                            description:
                              "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
                          })
                          .exactOptional(),
                        quant_fundamental_pe: z
                          .number()
                          .meta({
                            description:
                              "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
                          })
                          .exactOptional(),
                        quant_global_country: z
                          .number()
                          .meta({
                            description:
                              'Quantitative score analyzing global country themes and country-specific market factors.',
                          })
                          .exactOptional(),
                        quant_global_sector: z
                          .number()
                          .meta({
                            description:
                              'Quantitative score analyzing global sector themes and sector-specific performance factors.',
                          })
                          .exactOptional(),
                        quant_grade: z
                          .string()
                          .meta({
                            description:
                              "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
                          })
                          .exactOptional(),
                        quant_quality_diversification: z
                          .number()
                          .meta({
                            description:
                              'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
                          })
                          .exactOptional(),
                        quant_quality_firm: z
                          .number()
                          .meta({
                            description:
                              "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
                          })
                          .exactOptional(),
                        quant_quality_liquidity: z
                          .number()
                          .meta({
                            description:
                              'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
                          })
                          .exactOptional(),
                        quant_sentiment_iv: z
                          .number()
                          .meta({
                            description:
                              'Market sentiment score derived from implied volatility levels in options markets.',
                          })
                          .exactOptional(),
                        quant_sentiment_pc: z
                          .number()
                          .meta({
                            description:
                              'Market sentiment score derived from put/call option ratios and options activity.',
                          })
                          .exactOptional(),
                        quant_sentiment_si: z
                          .number()
                          .meta({
                            description:
                              'Market sentiment score based on short interest levels and short selling activity.',
                          })
                          .exactOptional(),
                        quant_technical_it: z
                          .number()
                          .meta({
                            description:
                              'Intermediate-term technical analysis score evaluating medium-term price trends.',
                          })
                          .exactOptional(),
                        quant_technical_lt: z
                          .number()
                          .meta({
                            description:
                              'Long-term technical analysis score assessing extended price trend patterns.',
                          })
                          .exactOptional(),
                        quant_technical_st: z
                          .number()
                          .meta({
                            description:
                              'Short-term technical analysis score based on recent price movements and trading patterns.',
                          })
                          .exactOptional(),
                        quant_total_score: z
                          .number()
                          .meta({
                            description:
                              "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
                          })
                          .exactOptional(),
                        reward_score: z
                          .number()
                          .meta({
                            description:
                              "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
                          })
                          .exactOptional(),
                        risk_country: z
                          .number()
                          .meta({
                            description:
                              "A component score assessing country-specific risks based on the ETF's geographic exposure.",
                          })
                          .exactOptional(),
                        risk_deviation: z
                          .number()
                          .meta({
                            description:
                              'A component score measuring how much the ETF deviates from expected performance.',
                          })
                          .exactOptional(),
                        risk_efficiency: z
                          .number()
                          .meta({
                            description:
                              'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
                          })
                          .exactOptional(),
                        risk_liquidity: z
                          .number()
                          .meta({
                            description:
                              'A component score measuring the liquidity risk and ease of trading the ETF.',
                          })
                          .exactOptional(),
                        risk_structure: z
                          .number()
                          .meta({
                            description:
                              "A component score evaluating risks related to the ETF's structural design and mechanics.",
                          })
                          .exactOptional(),
                        risk_total_score: z
                          .number()
                          .meta({
                            description:
                              "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
                          })
                          .exactOptional(),
                        risk_volatility: z
                          .number()
                          .meta({
                            description:
                              "A component score measuring the volatility risk of the ETF's price movements.",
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      z.object({
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        risk_total_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'risk_total_score.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'risk_total_score.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'risk_total_score.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'risk_total_score.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        reward_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'reward_score.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'reward_score.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'reward_score.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'reward_score.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_total_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_total_score.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_total_score.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_total_score.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_total_score.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_grade: z.string().exactOptional(),
        'quant_grade.any_of': z.string().exactOptional(),
        'quant_grade.gt': z.string().exactOptional(),
        'quant_grade.gte': z.string().exactOptional(),
        'quant_grade.lt': z.string().exactOptional(),
        'quant_grade.lte': z.string().exactOptional(),
        quant_composite_technical: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_technical.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_technical.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_technical.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_technical.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_sentiment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_sentiment.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_sentiment.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_sentiment.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_sentiment.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_behavioral: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_behavioral.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_behavioral.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_behavioral.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_behavioral.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_fundamental: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_fundamental.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_fundamental.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_fundamental.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_fundamental.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_global: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_global.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_global.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_global.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_global.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quant_composite_quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_quality.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_quality.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_quality.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'quant_composite_quality.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etf-global/v1/constituents',
    describeRoute({
      description:
        'ETF Global constituents data containing detailed information about the securities held within ETFs, including weights, market values, and security identifiers.',
      operationId: 'get_etf-global_v1_constituents',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    asset_class: 'Equity',
                    composite_ticker: 'SPY',
                    constituent_name: 'CAESARS ENTERTAINMENT INC COMMON STOCK',
                    constituent_rank: 42,
                    constituent_ticker: 'CZR',
                    country_of_exchange: 'US',
                    currency_traded: 'USD',
                    effective_date: '2025-09-18',
                    figi: 'BBG0074Q3NK6',
                    isin: 'US12769G1004',
                    market_value: 63308625.6,
                    processed_date: '2025-09-19',
                    security_type: 'Common Stock',
                    sedol: 'BMWWGB0',
                    shares_held: 2398054,
                    us_code: '12769G100',
                    weight: 0.0000958005,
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
                        asset_class: z
                          .string()
                          .meta({
                            description:
                              'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
                          })
                          .exactOptional(),
                        composite_ticker: z
                          .string()
                          .meta({
                            description:
                              'The stock ticker symbol of the ETF that holds these constituent securities.',
                          })
                          .exactOptional(),
                        constituent_name: z
                          .string()
                          .meta({
                            description:
                              'The full company or security name of the constituent holding.',
                          })
                          .exactOptional(),
                        constituent_rank: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
                          }),
                        constituent_ticker: z
                          .string()
                          .meta({
                            description:
                              'The stock ticker symbol of the individual security held within the ETF.',
                          })
                          .exactOptional(),
                        country_of_exchange: z
                          .string()
                          .meta({
                            description:
                              'The country where the exchange that lists this constituent security is located.',
                          })
                          .exactOptional(),
                        currency_traded: z
                          .string()
                          .meta({
                            description:
                              'The local currency in which this constituent security is denominated and traded.',
                          })
                          .exactOptional(),
                        effective_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        exchange: z
                          .string()
                          .meta({
                            description:
                              'The name of the stock exchange where this constituent security is primarily traded.',
                          })
                          .exactOptional(),
                        figi: z
                          .string()
                          .meta({
                            description:
                              'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
                          })
                          .exactOptional(),
                        isin: z
                          .string()
                          .meta({
                            description:
                              'The International Securities Identification Number, a global standard for identifying securities.',
                          })
                          .exactOptional(),
                        market_value: z
                          .number()
                          .meta({
                            description:
                              'The total market value of this constituent position held by the ETF.',
                          })
                          .exactOptional(),
                        processed_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          })
                          .exactOptional(),
                        security_type: z
                          .string()
                          .meta({
                            description:
                              "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
                          })
                          .exactOptional(),
                        sedol: z
                          .string()
                          .meta({
                            description:
                              'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
                          })
                          .exactOptional(),
                        shares_held: z
                          .number()
                          .meta({
                            description:
                              'The number of shares of this constituent security that the ETF currently owns.',
                          })
                          .exactOptional(),
                        us_code: z
                          .string()
                          .meta({
                            description:
                              'A unique identifier code for the constituent security in US markets.',
                          })
                          .exactOptional(),
                        weight: z
                          .number()
                          .meta({
                            description:
                              "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      z.object({
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        constituent_ticker: z.string().exactOptional(),
        'constituent_ticker.any_of': z.string().exactOptional(),
        'constituent_ticker.gt': z.string().exactOptional(),
        'constituent_ticker.gte': z.string().exactOptional(),
        'constituent_ticker.lt': z.string().exactOptional(),
        'constituent_ticker.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        us_code: z.string().exactOptional(),
        'us_code.any_of': z.string().exactOptional(),
        'us_code.gt': z.string().exactOptional(),
        'us_code.gte': z.string().exactOptional(),
        'us_code.lt': z.string().exactOptional(),
        'us_code.lte': z.string().exactOptional(),
        isin: z.string().exactOptional(),
        'isin.any_of': z.string().exactOptional(),
        'isin.gt': z.string().exactOptional(),
        'isin.gte': z.string().exactOptional(),
        'isin.lt': z.string().exactOptional(),
        'isin.lte': z.string().exactOptional(),
        figi: z.string().exactOptional(),
        'figi.any_of': z.string().exactOptional(),
        'figi.gt': z.string().exactOptional(),
        'figi.gte': z.string().exactOptional(),
        'figi.lt': z.string().exactOptional(),
        'figi.lte': z.string().exactOptional(),
        sedol: z.string().exactOptional(),
        'sedol.any_of': z.string().exactOptional(),
        'sedol.gt': z.string().exactOptional(),
        'sedol.gte': z.string().exactOptional(),
        'sedol.lt': z.string().exactOptional(),
        'sedol.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etf-global/v1/fund-flows',
    describeRoute({
      description:
        'ETF Global fund flow data containing information about ETF share movements, net asset values, and fund flow metrics.',
      operationId: 'get_etf-global_v1_fund-flows',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    composite_ticker: 'SPY',
                    effective_date: '2025-01-29',
                    fund_flow: -30235124.7,
                    nav: 601.877341,
                    processed_date: '2025-01-29',
                    shares_outstanding: 1047232116,
                  },
                  {
                    composite_ticker: 'SPY',
                    effective_date: '2025-01-30',
                    fund_flow: -2798729635.65,
                    nav: 605.0574,
                    processed_date: '2025-01-30',
                    shares_outstanding: 1042582116,
                  },
                  {
                    composite_ticker: 'SPY',
                    effective_date: '2025-01-31',
                    fund_flow: -3358068570,
                    nav: 602.044248,
                    processed_date: '2025-01-31',
                    shares_outstanding: 1037032116,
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
                        composite_ticker: z
                          .string()
                          .meta({
                            description:
                              'The stock ticker symbol used to identify this ETF on exchanges.',
                          })
                          .exactOptional(),
                        effective_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          })
                          .exactOptional(),
                        fund_flow: z
                          .number()
                          .meta({
                            description:
                              'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
                          })
                          .exactOptional(),
                        nav: z
                          .number()
                          .meta({
                            description:
                              "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
                          })
                          .exactOptional(),
                        processed_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          })
                          .exactOptional(),
                        shares_outstanding: z
                          .number()
                          .meta({
                            description:
                              'The total number of ETF shares currently issued and outstanding in the market.',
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      z.object({
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etf-global/v1/profiles',
    describeRoute({
      description:
        'ETF Global industry profile data containing comprehensive ETF metadata including financial metrics, operational details, and exposure information.',
      operationId: 'get_etf-global_v1_profiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    administrator: 'State Street Bank and Trust Company',
                    advisor: 'SSgA Funds Management, Inc.',
                    asset_class: 'Equity',
                    aum: 624531939442.66,
                    avg_daily_trading_volume: 51287737.3,
                    bid_ask_spread: 0.000042,
                    call_volume: 4797339,
                    category: 'Size and Style',
                    composite_ticker: 'SPY',
                    creation_fee: 3000,
                    creation_unit_size: 50000,
                    currency_exposure: { usd: 1.003 },
                    custodian: 'State Street Bank and Trust Company',
                    description: 'SPDR S&P 500 ETF Trust',
                    development_class: 'Developed Markets',
                    discount_premium: 0.136123,
                    distribution_frequency: 'Q',
                    distributor: 'ALPS Distributors, Inc.',
                    effective_date: '2025-01-02',
                    fee_waivers: 0,
                    fiscal_year_end: '31-Aug',
                    focus: 'Large Cap',
                    geographic_exposure: {
                      bm: 0.001,
                      ch: 0.003,
                      ie: 0.021,
                      je: 0.001,
                      lr: 0.001,
                      nl: 0.001,
                      pa: 0.001,
                      us: 0.967,
                    },
                    inception_date: '1993-01-22',
                    industry_exposure: {
                      aerospace_and_defense: 0.011,
                      air_freight_and_logistics: 0.004,
                      airlines: 0.002,
                      auto_components: 0,
                      automobiles: 0.024,
                      banks: 0.033,
                      beverages: 0.011,
                      biotechnology: 0.047,
                      building_products: 0.002,
                      capital_markets: 0.029,
                      cash_or_derivatives: 0.003,
                      chemicals: 0.007,
                      commercial_services_and_supplies: 0.004,
                      communications_equipment: 0.081,
                      construction_and_engineering: 0.001,
                      construction_materials: 0.001,
                      consumer_products: 0.001,
                      containers_and_packaging: 0.001,
                      distributors: 0.001,
                      diversified_consumer_services: 0.005,
                      diversified_financial_services: 0.029,
                      diversified_telecommunication_services: 0.009,
                      electrical_equipment: 0.009,
                      electronic_equipment_instruments_and_components: 0.001,
                      entertainment: 0.008,
                      equity_real_estate_investment: 0.001,
                      food_products: 0.006,
                      health_care_equipment_and_supplies: 0.031,
                      health_care_providers_and_services: 0.018,
                      health_care_technology: 0.003,
                      'hotels,_restaurants_and_leisure': 0.001,
                      hotels_restaurants_and_leisure: 0.014,
                      household_durables: 0.004,
                      household_products: 0.011,
                      industrial_conglomerates: 0.005,
                      insurance: 0.035,
                      it_services: 0.021,
                      leisure_products: 0,
                      machinery: 0.013,
                      media: 0.077,
                      metals_and_mining: 0.003,
                      oil_gas_and_consumable_fuels: 0.031,
                      real_estate_management_and_development: 0.018,
                      renewable_energy: 0.001,
                      road_and_rail: 0.003,
                      semiconductors_and_semiconductor_equipment: 0.115,
                      software: 0.101,
                      specialty_retail: 0.082,
                      technology_hardware_storage_and_peripherals: 0.001,
                      textiles_apparel_and_luxury_goods: 0.003,
                      tobacco: 0.006,
                      trading_companies_and_distributors: 0.002,
                      transportation_infrastructure: 0.006,
                      utilities: 0.022,
                    },
                    industry_group_exposure: {
                      automobiles_and_components: 0.024,
                      banks: 0.033,
                      capital_goods: 0.045,
                      cash_or_derivatives: 0.003,
                      commercial_and_professional_services: 0.005,
                      consumer_durables_and_apparel: 0.007,
                      consumer_services: 0.02,
                      diversified_financials: 0.058,
                      energy: 0.032,
                      food_and_staples_retailing: 0.018,
                      food_beverage_and_tobacco: 0.023,
                      health_care_equipment_and_services: 0.046,
                      household_and_personal_products: 0.011,
                      insurance: 0.035,
                      materials: 0.013,
                      media_and_entertainment: 0.084,
                      pharmaceuticals_biotechnology_and_life_sciences: 0.053,
                      real_estate: 0.02,
                      retailing: 0.065,
                      semiconductors_and_semiconductor_equipment: 0.115,
                      software_and_services: 0.12,
                      technology_hardware_and_equipment: 0.084,
                      telecommunication_services: 0.009,
                      transportation: 0.002,
                      transportation_and_logistics: 0.012,
                      utilities: 0.022,
                    },
                    issuer: 'SSgA',
                    lead_market_maker: 'None',
                    leverage_style: 'unleveraged',
                    levered_amount: 0,
                    listing_exchange: 'NYSE Arca, Inc.',
                    management_classification: 'passive',
                    management_fee: 0.0945,
                    net_expenses: 0.0945,
                    num_holdings: 504,
                    options_available: 1,
                    options_volume: 9346839,
                    other_expenses: 0,
                    primary_benchmark: 'S&P 500 Index',
                    processed_date: '2025-01-02',
                    product_type: 'etf',
                    put_call_ratio: 0.948338,
                    put_volume: 4549500,
                    region: 'North America',
                    sector_exposure: {
                      cash_or_derivatives: 0.003,
                      communications: 0.094,
                      consumer_discretionary: 0.113,
                      consumer_staples: 0.054,
                      energy: 0.032,
                      financials: 0.131,
                      health_care: 0.099,
                      industrials: 0.068,
                      materials: 0.013,
                      real_estate: 0.02,
                      technology: 0.321,
                      utilities: 0.022,
                    },
                    short_interest: 106750000,
                    subindustry_exposure: {
                      advertising: 0.001,
                      aerospace_and_defense: 0.011,
                      agricultural_and_farm_machinery: 0.002,
                      agricultural_products: 0.001,
                      air_freight_and_logistics: 0.004,
                      airlines: 0.002,
                      alternative_carriers: 0.009,
                      apparel_accessories_and_luxury: 0.003,
                      apparel_retail: 0.005,
                      application_software: 0.024,
                      asset_management_and_custody_banks: 0.006,
                      auto_parts_and_equipment: 0,
                      automobile_manufacturers: 0.024,
                      automotive_retail: 0.004,
                      biotechnology: 0.047,
                      brewers: 0,
                      building_products: 0.002,
                      cable_and_satellite: 0.004,
                      cash_or_derivatives: 0.003,
                      casinos_and_gaming: 0.001,
                      commodity_chemicals: 0.001,
                      communications_equipment: 0.081,
                      construction_and_engineering: 0.001,
                      construction_machinery_and_heavy_trucks: 0.006,
                      construction_materials: 0.001,
                      consumer_electronics: 0.001,
                      consumer_finance: 0.029,
                      data_processing_and_outsourced_services: 0.006,
                      distillers_and_vintners: 0.001,
                      distributors: 0,
                      diversified_banks: 0.033,
                      diversified_chemicals: 0.002,
                      diversified_metals_and_mining: 0.001,
                      diversified_support_services: 0.001,
                      drug_retail: 0,
                      electric_utilities: 0.013,
                      electrical_components_and_equipment: 0.009,
                      electronic_components: 0.001,
                      electronic_equipment_and_instruments: 0,
                      electronic_manufacturing_services: 0,
                      environmental_and_facilities_services: 0.003,
                      fertilizers_and_agricultural_che: 0.001,
                      financial_exchanges_and_data: 0.006,
                      food_retail: 0.002,
                      gas_utilities: 0,
                      general_merchandise_stores: 0.002,
                      health_care_distributors: 0.003,
                      health_care_equipment: 0.014,
                      health_care_facilities: 0.001,
                      health_care_services: 0.004,
                      health_care_supplies: 0.003,
                      heavy_electrical_equipment: 0.001,
                      highways_and_railtracks: 0.005,
                      home_improvement_retail: 0.012,
                      homebuilding: 0.002,
                      hotels_resorts_and_cruise_lines: 0.004,
                      household_products: 0.011,
                      hypermarkets_and_super_centers: 0.016,
                      independent_power_producers_and_energy_traders: 0.001,
                      industrial_conglomerates: 0.005,
                      industrial_machinery: 0.005,
                      insurance_brokers: 0.005,
                      integrated_oil_and_gas: 0.014,
                      interactive_media_and_services: 0.067,
                      internet_and_direct_marketing_retail: 0.043,
                      internet_services_and_infrastruc: 0.004,
                      investment_banking_and_brokerage: 0.01,
                      it_consulting_and_other_services: 0.011,
                      leisure_facilities: 0,
                      leisure_products: 0.001,
                      life_and_health_insurance: 0.003,
                      life_sciences_tools_and_services: 0.014,
                      managed_health_care: 0.013,
                      metal_and_glass_containers: 0.001,
                      movies_and_entertainment: 0.012,
                      multiutilities: 0.006,
                      oil_and_gas_equipment_and_services: 0.002,
                      oil_and_gas_exploration_and_production: 0.007,
                      oil_and_gas_refining_and_marketing: 0.003,
                      oil_and_gas_storage_and_transporta: 0.004,
                      packaged_foods_and_meats: 0.006,
                      paper_packaging: 0.001,
                      precious_metals_and_minerals: 0.001,
                      property_and_casualty_insurance: 0.027,
                      publishing_and_broadcasting: 0,
                      railroads: 0.001,
                      real_estate_services: 0.001,
                      reinsurance: 0,
                      reit: 0.019,
                      renewable_energy_equipment: 0.001,
                      research_and_consulting_services: 0.002,
                      restaurants: 0.009,
                      security_and_alarm_services: 0.004,
                      semiconductors: 0.115,
                      soft_drinks: 0.01,
                      specialty_chemicals: 0.004,
                      specialty_stores: 0.001,
                      steel: 0.001,
                      systems_software: 0.078,
                      technology_hardware_storage_and_peripherals: 0.002,
                      tobacco: 0.006,
                      trading_companies_and_distributors: 0.002,
                      trucking: 0.004,
                      water_utilities: 0,
                    },
                    tax_classification: 'Regulated Investment Company',
                    total_expenses: 0.0945,
                    transfer_agent: 'State Street Bank and Trust Company',
                    trustee: 'State Street Global Advisors Trust Company',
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
                        administrator: z
                          .string()
                          .meta({ description: 'The administrator of the ETF.' })
                          .exactOptional(),
                        advisor: z
                          .string()
                          .meta({ description: 'The investment advisor of the ETF.' })
                          .exactOptional(),
                        asset_class: z
                          .string()
                          .meta({
                            description:
                              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                          })
                          .exactOptional(),
                        aum: z
                          .number()
                          .meta({
                            description:
                              'The total assets under management, representing the current market value of all assets held by the ETF.',
                          })
                          .exactOptional(),
                        avg_daily_trading_volume: z
                          .number()
                          .meta({
                            description:
                              'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
                          })
                          .exactOptional(),
                        bid_ask_spread: z
                          .number()
                          .meta({
                            description:
                              'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
                          })
                          .exactOptional(),
                        call_volume: z
                          .number()
                          .meta({ description: 'Call options volume.' })
                          .exactOptional(),
                        category: z
                          .string()
                          .meta({
                            description:
                              "The broad investment category that describes the ETF's investment focus and strategy.",
                          })
                          .exactOptional(),
                        composite_ticker: z
                          .string()
                          .meta({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          })
                          .exactOptional(),
                        coupon_exposure: z
                          .array(z.object({ key: z.string(), value: z.number() }))
                          .meta({ description: 'Coupon exposure breakdown for fixed income ETFs.' })
                          .exactOptional(),
                        creation_fee: z
                          .number()
                          .meta({ description: 'The fee for creating new shares of the ETF.' })
                          .exactOptional(),
                        creation_unit_size: z
                          .number()
                          .meta({ description: 'The size of creation units for the ETF.' })
                          .exactOptional(),
                        currency_exposure: z
                          .array(z.object({ key: z.string(), value: z.number() }))
                          .meta({ description: 'Currency exposure breakdown of the ETF.' })
                          .exactOptional(),
                        custodian: z
                          .string()
                          .meta({ description: 'The custodian of the ETF assets.' })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({
                            description: 'The official name and description of the ETF product.',
                          })
                          .exactOptional(),
                        development_class: z
                          .string()
                          .meta({
                            description:
                              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                          })
                          .exactOptional(),
                        discount_premium: z
                          .number()
                          .meta({ description: 'Discount or premium to net asset value.' })
                          .exactOptional(),
                        distribution_frequency: z
                          .string()
                          .meta({ description: 'How frequently the ETF makes distributions.' })
                          .exactOptional(),
                        distributor: z
                          .string()
                          .meta({ description: 'The distributor of the ETF.' })
                          .exactOptional(),
                        effective_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          })
                          .exactOptional(),
                        fee_waivers: z
                          .number()
                          .meta({ description: 'Any fee waivers applied to the ETF.' })
                          .exactOptional(),
                        fiscal_year_end: z
                          .string()
                          .meta({ description: 'The fiscal year end date for the ETF.' })
                          .exactOptional(),
                        focus: z
                          .string()
                          .meta({
                            description:
                              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                          })
                          .exactOptional(),
                        futures_commission_merchant: z
                          .string()
                          .meta({ description: 'The futures commission merchant, if applicable.' })
                          .exactOptional(),
                        geographic_exposure: z
                          .array(z.object({ key: z.string(), value: z.number() }))
                          .meta({ description: 'Geographic exposure breakdown of the ETF.' })
                          .exactOptional(),
                        inception_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date when this ETF was first launched and became available for trading.',
                          })
                          .exactOptional(),
                        industry_exposure: z
                          .array(z.object({ key: z.string(), value: z.number() }))
                          .meta({ description: 'Industry exposure breakdown of the ETF.' })
                          .exactOptional(),
                        industry_group_exposure: z
                          .array(z.object({ key: z.string(), value: z.number() }))
                          .meta({ description: 'Industry group exposure breakdown of the ETF.' })
                          .exactOptional(),
                        issuer: z
                          .string()
                          .meta({
                            description:
                              'The financial institution or fund company that created and sponsors this ETF.',
                          })
                          .exactOptional(),
                        lead_market_maker: z
                          .string()
                          .meta({ description: 'The lead market maker for the ETF.' })
                          .exactOptional(),
                        leverage_style: z
                          .string()
                          .meta({
                            description:
                              "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
                          }),
                        levered_amount: z
                          .number()
                          .meta({
                            description:
                              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                          })
                          .exactOptional(),
                        listing_exchange: z
                          .string()
                          .meta({ description: 'The primary exchange where the ETF is listed.' })
                          .exactOptional(),
                        management_classification: z
                          .string()
                          .meta({
                            description:
                              'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
                          }),
                        management_fee: z
                          .number()
                          .meta({
                            description:
                              "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
                          })
                          .exactOptional(),
                        maturity_exposure: z
                          .array(z.object({ key: z.string(), value: z.number() }))
                          .meta({
                            description: 'Maturity exposure breakdown for fixed income ETFs.',
                          })
                          .exactOptional(),
                        net_expenses: z
                          .number()
                          .meta({ description: 'Net expenses after waivers.' })
                          .exactOptional(),
                        num_holdings: z
                          .number()
                          .meta({ description: 'Number of holdings in the ETF.' })
                          .exactOptional(),
                        options_available: z
                          .int32()
                          .meta({ description: 'Availability of options on the ETF.' })
                          .exactOptional(),
                        options_volume: z
                          .number()
                          .meta({ description: 'Options trading volume for the ETF.' })
                          .exactOptional(),
                        other_expenses: z
                          .number()
                          .meta({ description: 'Other expenses charged by the ETF.' })
                          .exactOptional(),
                        portfolio_manager: z
                          .string()
                          .meta({ description: 'The portfolio manager of the ETF.' })
                          .exactOptional(),
                        primary_benchmark: z
                          .string()
                          .meta({
                            description:
                              'The main index or benchmark that this ETF is designed to track or replicate.',
                          })
                          .exactOptional(),
                        processed_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          })
                          .exactOptional(),
                        product_type: z
                          .string()
                          .meta({
                            description:
                              "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
                          }),
                        put_call_ratio: z
                          .number()
                          .meta({ description: 'Put/call ratio for options on the ETF.' })
                          .exactOptional(),
                        put_volume: z
                          .number()
                          .meta({ description: 'Put options volume.' })
                          .exactOptional(),
                        region: z
                          .string()
                          .meta({
                            description:
                              'The geographic region or area of the world where the ETF concentrates its investments.',
                          })
                          .exactOptional(),
                        sector_exposure: z
                          .array(z.object({ key: z.string(), value: z.number() }))
                          .meta({ description: 'Sector exposure breakdown of the ETF.' })
                          .exactOptional(),
                        short_interest: z
                          .number()
                          .meta({ description: 'Short interest in the ETF.' })
                          .exactOptional(),
                        subadvisor: z
                          .string()
                          .meta({ description: 'The subadvisor of the ETF, if applicable.' })
                          .exactOptional(),
                        subindustry_exposure: z
                          .array(z.object({ key: z.string(), value: z.number() }))
                          .meta({ description: 'Sub-industry exposure breakdown of the ETF.' })
                          .exactOptional(),
                        tax_classification: z
                          .string()
                          .meta({
                            description:
                              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                          })
                          .exactOptional(),
                        total_expenses: z
                          .number()
                          .meta({
                            description:
                              'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
                          })
                          .exactOptional(),
                        transfer_agent: z
                          .string()
                          .meta({ description: 'The transfer agent for the ETF.' })
                          .exactOptional(),
                        trustee: z
                          .string()
                          .meta({ description: 'The trustee of the ETF.' })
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      z.object({
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/etf-global/v1/taxonomies',
    describeRoute({
      description:
        'ETF Global taxonomy data containing detailed classification and categorization information for ETFs including investment strategy, methodology, and structural characteristics.',
      operationId: 'get_etf-global_v1_taxonomies',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                request_id: 1,
                results: [
                  {
                    asset_class: 'Equity',
                    category: 'Size and Style',
                    composite_ticker: 'SPY',
                    country: 'U.S.',
                    description: 'SPDR S&P 500 ETF Trust',
                    development_class: 'Developed Markets',
                    effective_date: '2025-09-19',
                    exposure_mechanism: 'Blended Replication',
                    factor: 'Size',
                    focus: 'Large Cap',
                    holdings_disclosure_frequency: 'Daily',
                    inception_date: '1993-01-22',
                    isin: 'US78462F1030',
                    issuer: 'SSgA',
                    leverage_style: 'unleveraged',
                    levered_amount: 0,
                    management_classification: 'passive',
                    management_style: 'Passive - Representative Sampling',
                    objective: 'Index-Tracking',
                    primary_benchmark: 'S&P 500 Index',
                    processed_date: '2025-09-19',
                    product_type: 'etf',
                    rebalance_frequency: 'Quarterly',
                    reconstitution_frequency: 'Quarterly',
                    region: 'North America',
                    selection_methodology:
                      'Modified Market Cap, Fundamental Multifactor, Liquidity',
                    selection_universe: 'U.S. Large Caps',
                    strategic_focus: 'Factor',
                    targeted_focus: 'Size',
                    tax_classification: 'Regulated Investment Company',
                    us_code: '78462F103',
                    weighting_methodology: 'Modified Market Capitalization-Weighted',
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
                        asset_class: z
                          .string()
                          .meta({
                            description:
                              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                          })
                          .exactOptional(),
                        category: z
                          .string()
                          .meta({
                            description:
                              "The broad investment category that describes the ETF's investment focus and strategy.",
                          })
                          .exactOptional(),
                        composite_ticker: z
                          .string()
                          .meta({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description: 'The specific country focus of the ETF, if applicable.',
                          })
                          .exactOptional(),
                        credit_quality_rating: z
                          .string()
                          .meta({ description: 'Credit quality rating for fixed income ETFs.' })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({
                            description: 'The official name and description of the ETF product.',
                          })
                          .exactOptional(),
                        development_class: z
                          .string()
                          .meta({
                            description:
                              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                          })
                          .exactOptional(),
                        duration: z
                          .string()
                          .meta({
                            description: 'The duration characteristics for fixed income ETFs.',
                          })
                          .exactOptional(),
                        effective_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          })
                          .exactOptional(),
                        esg: z
                          .string()
                          .meta({
                            description: 'Environmental, Social, and Governance characteristics.',
                          })
                          .exactOptional(),
                        exposure_mechanism: z
                          .string()
                          .meta({ description: 'The mechanism used to achieve exposure.' })
                          .exactOptional(),
                        factor: z
                          .string()
                          .meta({ description: 'Factor exposure characteristics of the ETF.' })
                          .exactOptional(),
                        focus: z
                          .string()
                          .meta({
                            description:
                              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                          })
                          .exactOptional(),
                        hedge_reset: z
                          .string()
                          .meta({ description: 'The frequency of hedge reset, if applicable.' })
                          .exactOptional(),
                        holdings_disclosure_frequency: z
                          .string()
                          .meta({ description: 'How frequently holdings are disclosed.' })
                          .exactOptional(),
                        inception_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date when this ETF was first launched and became available for trading.',
                          })
                          .exactOptional(),
                        isin: z
                          .string()
                          .meta({
                            description:
                              'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
                          })
                          .exactOptional(),
                        issuer: z
                          .string()
                          .meta({
                            description:
                              'The financial institution or fund company that created and sponsors this ETF.',
                          })
                          .exactOptional(),
                        leverage_reset: z
                          .string()
                          .meta({ description: 'The frequency of leverage reset, if applicable.' })
                          .exactOptional(),
                        leverage_style: z
                          .string()
                          .meta({
                            description:
                              "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
                          }),
                        levered_amount: z
                          .number()
                          .meta({
                            description:
                              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                          })
                          .exactOptional(),
                        management_classification: z
                          .string()
                          .meta({
                            description:
                              'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
                          }),
                        management_style: z
                          .string()
                          .meta({
                            description:
                              'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
                          })
                          .exactOptional(),
                        maturity: z
                          .string()
                          .meta({ description: 'The maturity profile for fixed income ETFs.' })
                          .exactOptional(),
                        objective: z
                          .string()
                          .meta({ description: 'The primary investment objective of the ETF.' })
                          .exactOptional(),
                        primary_benchmark: z
                          .string()
                          .meta({
                            description:
                              'The main index or benchmark that this ETF is designed to track or replicate.',
                          })
                          .exactOptional(),
                        processed_date: z.iso
                          .date()
                          .meta({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          })
                          .exactOptional(),
                        product_type: z
                          .string()
                          .meta({
                            description:
                              "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
                          }),
                        rebalance_frequency: z
                          .string()
                          .meta({ description: 'How frequently the ETF rebalances its holdings.' })
                          .exactOptional(),
                        reconstitution_frequency: z
                          .string()
                          .meta({ description: 'How frequently the index is reconstituted.' })
                          .exactOptional(),
                        region: z
                          .string()
                          .meta({
                            description:
                              'The geographic region or area of the world where the ETF concentrates its investments.',
                          })
                          .exactOptional(),
                        secondary_objective: z
                          .string()
                          .meta({
                            description: 'The secondary investment objective, if applicable.',
                          })
                          .exactOptional(),
                        selection_methodology: z
                          .string()
                          .meta({ description: 'The methodology used to select securities.' })
                          .exactOptional(),
                        selection_universe: z
                          .string()
                          .meta({ description: 'The universe from which securities are selected.' })
                          .exactOptional(),
                        strategic_focus: z
                          .string()
                          .meta({ description: 'The strategic investment focus of the ETF.' })
                          .exactOptional(),
                        targeted_focus: z
                          .string()
                          .meta({ description: 'The targeted investment focus of the ETF.' })
                          .exactOptional(),
                        tax_classification: z
                          .string()
                          .meta({
                            description:
                              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                          })
                          .exactOptional(),
                        us_code: z
                          .string()
                          .meta({
                            description:
                              'A unique identifier code that identifies this ETF in US markets.',
                          })
                          .exactOptional(),
                        weighting_methodology: z
                          .string()
                          .meta({ description: 'The methodology used to weight holdings.' })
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      z.object({
        processed_date: z.string().exactOptional(),
        'processed_date.gt': z.string().exactOptional(),
        'processed_date.gte': z.string().exactOptional(),
        'processed_date.lt': z.string().exactOptional(),
        'processed_date.lte': z.string().exactOptional(),
        effective_date: z.string().exactOptional(),
        'effective_date.gt': z.string().exactOptional(),
        'effective_date.gte': z.string().exactOptional(),
        'effective_date.lt': z.string().exactOptional(),
        'effective_date.lte': z.string().exactOptional(),
        composite_ticker: z.string().exactOptional(),
        'composite_ticker.any_of': z.string().exactOptional(),
        'composite_ticker.gt': z.string().exactOptional(),
        'composite_ticker.gte': z.string().exactOptional(),
        'composite_ticker.lt': z.string().exactOptional(),
        'composite_ticker.lte': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().default('composite_ticker.asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
