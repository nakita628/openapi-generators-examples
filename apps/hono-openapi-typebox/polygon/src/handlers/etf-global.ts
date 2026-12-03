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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        composite_ticker: Type.Optional(
                          Type.String({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          }),
                        ),
                        effective_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        ),
                        processed_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        quant_composite_behavioral: Type.Optional(
                          Type.Number({
                            description:
                              'Behavioral analysis score measuring investor psychology and market behavior patterns.',
                          }),
                        ),
                        quant_composite_fundamental: Type.Optional(
                          Type.Number({
                            description:
                              'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
                          }),
                        ),
                        quant_composite_global: Type.Optional(
                          Type.Number({
                            description:
                              'Overall global theme score combining sector and country analysis for macro investment views.',
                          }),
                        ),
                        quant_composite_quality: Type.Optional(
                          Type.Number({
                            description:
                              'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
                          }),
                        ),
                        quant_composite_sentiment: Type.Optional(
                          Type.Number({
                            description:
                              'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
                          }),
                        ),
                        quant_composite_technical: Type.Optional(
                          Type.Number({
                            description:
                              'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
                          }),
                        ),
                        quant_fundamental_div: Type.Optional(
                          Type.Number({
                            description:
                              "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
                          }),
                        ),
                        quant_fundamental_pb: Type.Optional(
                          Type.Number({
                            description:
                              "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
                          }),
                        ),
                        quant_fundamental_pcf: Type.Optional(
                          Type.Number({
                            description:
                              "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
                          }),
                        ),
                        quant_fundamental_pe: Type.Optional(
                          Type.Number({
                            description:
                              "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
                          }),
                        ),
                        quant_global_country: Type.Optional(
                          Type.Number({
                            description:
                              'Quantitative score analyzing global country themes and country-specific market factors.',
                          }),
                        ),
                        quant_global_sector: Type.Optional(
                          Type.Number({
                            description:
                              'Quantitative score analyzing global sector themes and sector-specific performance factors.',
                          }),
                        ),
                        quant_grade: Type.Optional(
                          Type.String({
                            description:
                              "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
                          }),
                        ),
                        quant_quality_diversification: Type.Optional(
                          Type.Number({
                            description:
                              'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
                          }),
                        ),
                        quant_quality_firm: Type.Optional(
                          Type.Number({
                            description:
                              "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
                          }),
                        ),
                        quant_quality_liquidity: Type.Optional(
                          Type.Number({
                            description:
                              'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
                          }),
                        ),
                        quant_sentiment_iv: Type.Optional(
                          Type.Number({
                            description:
                              'Market sentiment score derived from implied volatility levels in options markets.',
                          }),
                        ),
                        quant_sentiment_pc: Type.Optional(
                          Type.Number({
                            description:
                              'Market sentiment score derived from put/call option ratios and options activity.',
                          }),
                        ),
                        quant_sentiment_si: Type.Optional(
                          Type.Number({
                            description:
                              'Market sentiment score based on short interest levels and short selling activity.',
                          }),
                        ),
                        quant_technical_it: Type.Optional(
                          Type.Number({
                            description:
                              'Intermediate-term technical analysis score evaluating medium-term price trends.',
                          }),
                        ),
                        quant_technical_lt: Type.Optional(
                          Type.Number({
                            description:
                              'Long-term technical analysis score assessing extended price trend patterns.',
                          }),
                        ),
                        quant_technical_st: Type.Optional(
                          Type.Number({
                            description:
                              'Short-term technical analysis score based on recent price movements and trading patterns.',
                          }),
                        ),
                        quant_total_score: Type.Optional(
                          Type.Number({
                            description:
                              "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
                          }),
                        ),
                        reward_score: Type.Optional(
                          Type.Number({
                            description:
                              "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
                          }),
                        ),
                        risk_country: Type.Optional(
                          Type.Number({
                            description:
                              "A component score assessing country-specific risks based on the ETF's geographic exposure.",
                          }),
                        ),
                        risk_deviation: Type.Optional(
                          Type.Number({
                            description:
                              'A component score measuring how much the ETF deviates from expected performance.',
                          }),
                        ),
                        risk_efficiency: Type.Optional(
                          Type.Number({
                            description:
                              'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
                          }),
                        ),
                        risk_liquidity: Type.Optional(
                          Type.Number({
                            description:
                              'A component score measuring the liquidity risk and ease of trading the ETF.',
                          }),
                        ),
                        risk_structure: Type.Optional(
                          Type.Number({
                            description:
                              "A component score evaluating risks related to the ETF's structural design and mechanics.",
                          }),
                        ),
                        risk_total_score: Type.Optional(
                          Type.Number({
                            description:
                              "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
                          }),
                        ),
                        risk_volatility: Type.Optional(
                          Type.Number({
                            description:
                              "A component score measuring the volatility risk of the ETF's price movements.",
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
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          composite_ticker: Type.Optional(Type.String()),
          'composite_ticker.any_of': Type.Optional(Type.String()),
          'composite_ticker.gt': Type.Optional(Type.String()),
          'composite_ticker.gte': Type.Optional(Type.String()),
          'composite_ticker.lt': Type.Optional(Type.String()),
          'composite_ticker.lte': Type.Optional(Type.String()),
          processed_date: Type.Optional(Type.String()),
          'processed_date.gt': Type.Optional(Type.String()),
          'processed_date.gte': Type.Optional(Type.String()),
          'processed_date.lt': Type.Optional(Type.String()),
          'processed_date.lte': Type.Optional(Type.String()),
          effective_date: Type.Optional(Type.String()),
          'effective_date.gt': Type.Optional(Type.String()),
          'effective_date.gte': Type.Optional(Type.String()),
          'effective_date.lt': Type.Optional(Type.String()),
          'effective_date.lte': Type.Optional(Type.String()),
          risk_total_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'risk_total_score.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'risk_total_score.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'risk_total_score.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'risk_total_score.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          reward_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'reward_score.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'reward_score.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'reward_score.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'reward_score.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quant_total_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_total_score.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_total_score.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_total_score.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_total_score.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quant_grade: Type.Optional(Type.String()),
          'quant_grade.any_of': Type.Optional(Type.String()),
          'quant_grade.gt': Type.Optional(Type.String()),
          'quant_grade.gte': Type.Optional(Type.String()),
          'quant_grade.lt': Type.Optional(Type.String()),
          'quant_grade.lte': Type.Optional(Type.String()),
          quant_composite_technical: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_technical.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_technical.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_technical.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_technical.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quant_composite_sentiment: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_sentiment.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_sentiment.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_sentiment.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_sentiment.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quant_composite_behavioral: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_behavioral.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_behavioral.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_behavioral.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_behavioral.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quant_composite_fundamental: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_fundamental.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_fundamental.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_fundamental.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_fundamental.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quant_composite_global: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_global.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_global.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_global.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_global.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quant_composite_quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_quality.gt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_quality.gte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_quality.lt': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'quant_composite_quality.lte': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'composite_ticker.asc' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        asset_class: Type.Optional(
                          Type.String({
                            description:
                              'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
                          }),
                        ),
                        composite_ticker: Type.Optional(
                          Type.String({
                            description:
                              'The stock ticker symbol of the ETF that holds these constituent securities.',
                          }),
                        ),
                        constituent_name: Type.Optional(
                          Type.String({
                            description:
                              'The full company or security name of the constituent holding.',
                          }),
                        ),
                        constituent_rank: Type.Integer({
                          description:
                            'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
                        }),
                        constituent_ticker: Type.Optional(
                          Type.String({
                            description:
                              'The stock ticker symbol of the individual security held within the ETF.',
                          }),
                        ),
                        country_of_exchange: Type.Optional(
                          Type.String({
                            description:
                              'The country where the exchange that lists this constituent security is located.',
                          }),
                        ),
                        currency_traded: Type.Optional(
                          Type.String({
                            description:
                              'The local currency in which this constituent security is denominated and traded.',
                          }),
                        ),
                        effective_date: Type.String({
                          format: 'date',
                          description:
                            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                        }),
                        exchange: Type.Optional(
                          Type.String({
                            description:
                              'The name of the stock exchange where this constituent security is primarily traded.',
                          }),
                        ),
                        figi: Type.Optional(
                          Type.String({
                            description:
                              'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
                          }),
                        ),
                        isin: Type.Optional(
                          Type.String({
                            description:
                              'The International Securities Identification Number, a global standard for identifying securities.',
                          }),
                        ),
                        market_value: Type.Optional(
                          Type.Number({
                            description:
                              'The total market value of this constituent position held by the ETF.',
                          }),
                        ),
                        processed_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        security_type: Type.Optional(
                          Type.String({
                            description:
                              "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
                          }),
                        ),
                        sedol: Type.Optional(
                          Type.String({
                            description:
                              'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
                          }),
                        ),
                        shares_held: Type.Optional(
                          Type.Number({
                            description:
                              'The number of shares of this constituent security that the ETF currently owns.',
                          }),
                        ),
                        us_code: Type.Optional(
                          Type.String({
                            description:
                              'A unique identifier code for the constituent security in US markets.',
                          }),
                        ),
                        weight: Type.Optional(
                          Type.Number({
                            description:
                              "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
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
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          composite_ticker: Type.Optional(Type.String()),
          'composite_ticker.any_of': Type.Optional(Type.String()),
          'composite_ticker.gt': Type.Optional(Type.String()),
          'composite_ticker.gte': Type.Optional(Type.String()),
          'composite_ticker.lt': Type.Optional(Type.String()),
          'composite_ticker.lte': Type.Optional(Type.String()),
          constituent_ticker: Type.Optional(Type.String()),
          'constituent_ticker.any_of': Type.Optional(Type.String()),
          'constituent_ticker.gt': Type.Optional(Type.String()),
          'constituent_ticker.gte': Type.Optional(Type.String()),
          'constituent_ticker.lt': Type.Optional(Type.String()),
          'constituent_ticker.lte': Type.Optional(Type.String()),
          effective_date: Type.Optional(Type.String()),
          'effective_date.gt': Type.Optional(Type.String()),
          'effective_date.gte': Type.Optional(Type.String()),
          'effective_date.lt': Type.Optional(Type.String()),
          'effective_date.lte': Type.Optional(Type.String()),
          processed_date: Type.Optional(Type.String()),
          'processed_date.gt': Type.Optional(Type.String()),
          'processed_date.gte': Type.Optional(Type.String()),
          'processed_date.lt': Type.Optional(Type.String()),
          'processed_date.lte': Type.Optional(Type.String()),
          us_code: Type.Optional(Type.String()),
          'us_code.any_of': Type.Optional(Type.String()),
          'us_code.gt': Type.Optional(Type.String()),
          'us_code.gte': Type.Optional(Type.String()),
          'us_code.lt': Type.Optional(Type.String()),
          'us_code.lte': Type.Optional(Type.String()),
          isin: Type.Optional(Type.String()),
          'isin.any_of': Type.Optional(Type.String()),
          'isin.gt': Type.Optional(Type.String()),
          'isin.gte': Type.Optional(Type.String()),
          'isin.lt': Type.Optional(Type.String()),
          'isin.lte': Type.Optional(Type.String()),
          figi: Type.Optional(Type.String()),
          'figi.any_of': Type.Optional(Type.String()),
          'figi.gt': Type.Optional(Type.String()),
          'figi.gte': Type.Optional(Type.String()),
          'figi.lt': Type.Optional(Type.String()),
          'figi.lte': Type.Optional(Type.String()),
          sedol: Type.Optional(Type.String()),
          'sedol.any_of': Type.Optional(Type.String()),
          'sedol.gt': Type.Optional(Type.String()),
          'sedol.gte': Type.Optional(Type.String()),
          'sedol.lt': Type.Optional(Type.String()),
          'sedol.lte': Type.Optional(Type.String()),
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
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'composite_ticker.asc' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        composite_ticker: Type.Optional(
                          Type.String({
                            description:
                              'The stock ticker symbol used to identify this ETF on exchanges.',
                          }),
                        ),
                        effective_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        ),
                        fund_flow: Type.Optional(
                          Type.Number({
                            description:
                              'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
                          }),
                        ),
                        nav: Type.Optional(
                          Type.Number({
                            description:
                              "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
                          }),
                        ),
                        processed_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        shares_outstanding: Type.Optional(
                          Type.Number({
                            description:
                              'The total number of ETF shares currently issued and outstanding in the market.',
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
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          processed_date: Type.Optional(Type.String()),
          'processed_date.gt': Type.Optional(Type.String()),
          'processed_date.gte': Type.Optional(Type.String()),
          'processed_date.lt': Type.Optional(Type.String()),
          'processed_date.lte': Type.Optional(Type.String()),
          effective_date: Type.Optional(Type.String()),
          'effective_date.gt': Type.Optional(Type.String()),
          'effective_date.gte': Type.Optional(Type.String()),
          'effective_date.lt': Type.Optional(Type.String()),
          'effective_date.lte': Type.Optional(Type.String()),
          composite_ticker: Type.Optional(Type.String()),
          'composite_ticker.any_of': Type.Optional(Type.String()),
          'composite_ticker.gt': Type.Optional(Type.String()),
          'composite_ticker.gte': Type.Optional(Type.String()),
          'composite_ticker.lt': Type.Optional(Type.String()),
          'composite_ticker.lte': Type.Optional(Type.String()),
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
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'composite_ticker.asc' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        administrator: Type.Optional(
                          Type.String({ description: 'The administrator of the ETF.' }),
                        ),
                        advisor: Type.Optional(
                          Type.String({ description: 'The investment advisor of the ETF.' }),
                        ),
                        asset_class: Type.Optional(
                          Type.String({
                            description:
                              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                          }),
                        ),
                        aum: Type.Optional(
                          Type.Number({
                            description:
                              'The total assets under management, representing the current market value of all assets held by the ETF.',
                          }),
                        ),
                        avg_daily_trading_volume: Type.Optional(
                          Type.Number({
                            description:
                              'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
                          }),
                        ),
                        bid_ask_spread: Type.Optional(
                          Type.Number({
                            description:
                              'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
                          }),
                        ),
                        call_volume: Type.Optional(
                          Type.Number({ description: 'Call options volume.' }),
                        ),
                        category: Type.Optional(
                          Type.String({
                            description:
                              "The broad investment category that describes the ETF's investment focus and strategy.",
                          }),
                        ),
                        composite_ticker: Type.Optional(
                          Type.String({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          }),
                        ),
                        coupon_exposure: Type.Optional(
                          Type.Array(Type.Object({ key: Type.String(), value: Type.Number() }), {
                            description: 'Coupon exposure breakdown for fixed income ETFs.',
                          }),
                        ),
                        creation_fee: Type.Optional(
                          Type.Number({
                            description: 'The fee for creating new shares of the ETF.',
                          }),
                        ),
                        creation_unit_size: Type.Optional(
                          Type.Number({ description: 'The size of creation units for the ETF.' }),
                        ),
                        currency_exposure: Type.Optional(
                          Type.Array(Type.Object({ key: Type.String(), value: Type.Number() }), {
                            description: 'Currency exposure breakdown of the ETF.',
                          }),
                        ),
                        custodian: Type.Optional(
                          Type.String({ description: 'The custodian of the ETF assets.' }),
                        ),
                        description: Type.Optional(
                          Type.String({
                            description: 'The official name and description of the ETF product.',
                          }),
                        ),
                        development_class: Type.Optional(
                          Type.String({
                            description:
                              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                          }),
                        ),
                        discount_premium: Type.Optional(
                          Type.Number({ description: 'Discount or premium to net asset value.' }),
                        ),
                        distribution_frequency: Type.Optional(
                          Type.String({
                            description: 'How frequently the ETF makes distributions.',
                          }),
                        ),
                        distributor: Type.Optional(
                          Type.String({ description: 'The distributor of the ETF.' }),
                        ),
                        effective_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        ),
                        fee_waivers: Type.Optional(
                          Type.Number({ description: 'Any fee waivers applied to the ETF.' }),
                        ),
                        fiscal_year_end: Type.Optional(
                          Type.String({ description: 'The fiscal year end date for the ETF.' }),
                        ),
                        focus: Type.Optional(
                          Type.String({
                            description:
                              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                          }),
                        ),
                        futures_commission_merchant: Type.Optional(
                          Type.String({
                            description: 'The futures commission merchant, if applicable.',
                          }),
                        ),
                        geographic_exposure: Type.Optional(
                          Type.Array(Type.Object({ key: Type.String(), value: Type.Number() }), {
                            description: 'Geographic exposure breakdown of the ETF.',
                          }),
                        ),
                        inception_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date when this ETF was first launched and became available for trading.',
                          }),
                        ),
                        industry_exposure: Type.Optional(
                          Type.Array(Type.Object({ key: Type.String(), value: Type.Number() }), {
                            description: 'Industry exposure breakdown of the ETF.',
                          }),
                        ),
                        industry_group_exposure: Type.Optional(
                          Type.Array(Type.Object({ key: Type.String(), value: Type.Number() }), {
                            description: 'Industry group exposure breakdown of the ETF.',
                          }),
                        ),
                        issuer: Type.Optional(
                          Type.String({
                            description:
                              'The financial institution or fund company that created and sponsors this ETF.',
                          }),
                        ),
                        lead_market_maker: Type.Optional(
                          Type.String({ description: 'The lead market maker for the ETF.' }),
                        ),
                        leverage_style: Type.String({
                          description:
                            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
                        }),
                        levered_amount: Type.Optional(
                          Type.Number({
                            description:
                              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                          }),
                        ),
                        listing_exchange: Type.Optional(
                          Type.String({
                            description: 'The primary exchange where the ETF is listed.',
                          }),
                        ),
                        management_classification: Type.String({
                          description:
                            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
                        }),
                        management_fee: Type.Optional(
                          Type.Number({
                            description:
                              "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
                          }),
                        ),
                        maturity_exposure: Type.Optional(
                          Type.Array(Type.Object({ key: Type.String(), value: Type.Number() }), {
                            description: 'Maturity exposure breakdown for fixed income ETFs.',
                          }),
                        ),
                        net_expenses: Type.Optional(
                          Type.Number({ description: 'Net expenses after waivers.' }),
                        ),
                        num_holdings: Type.Optional(
                          Type.Number({ description: 'Number of holdings in the ETF.' }),
                        ),
                        options_available: Type.Optional(
                          Type.Integer({ description: 'Availability of options on the ETF.' }),
                        ),
                        options_volume: Type.Optional(
                          Type.Number({ description: 'Options trading volume for the ETF.' }),
                        ),
                        other_expenses: Type.Optional(
                          Type.Number({ description: 'Other expenses charged by the ETF.' }),
                        ),
                        portfolio_manager: Type.Optional(
                          Type.String({ description: 'The portfolio manager of the ETF.' }),
                        ),
                        primary_benchmark: Type.Optional(
                          Type.String({
                            description:
                              'The main index or benchmark that this ETF is designed to track or replicate.',
                          }),
                        ),
                        processed_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        product_type: Type.String({
                          description:
                            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
                        }),
                        put_call_ratio: Type.Optional(
                          Type.Number({ description: 'Put/call ratio for options on the ETF.' }),
                        ),
                        put_volume: Type.Optional(
                          Type.Number({ description: 'Put options volume.' }),
                        ),
                        region: Type.Optional(
                          Type.String({
                            description:
                              'The geographic region or area of the world where the ETF concentrates its investments.',
                          }),
                        ),
                        sector_exposure: Type.Optional(
                          Type.Array(Type.Object({ key: Type.String(), value: Type.Number() }), {
                            description: 'Sector exposure breakdown of the ETF.',
                          }),
                        ),
                        short_interest: Type.Optional(
                          Type.Number({ description: 'Short interest in the ETF.' }),
                        ),
                        subadvisor: Type.Optional(
                          Type.String({ description: 'The subadvisor of the ETF, if applicable.' }),
                        ),
                        subindustry_exposure: Type.Optional(
                          Type.Array(Type.Object({ key: Type.String(), value: Type.Number() }), {
                            description: 'Sub-industry exposure breakdown of the ETF.',
                          }),
                        ),
                        tax_classification: Type.Optional(
                          Type.String({
                            description:
                              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                          }),
                        ),
                        total_expenses: Type.Optional(
                          Type.Number({
                            description:
                              'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
                          }),
                        ),
                        transfer_agent: Type.Optional(
                          Type.String({ description: 'The transfer agent for the ETF.' }),
                        ),
                        trustee: Type.Optional(
                          Type.String({ description: 'The trustee of the ETF.' }),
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
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          processed_date: Type.Optional(Type.String()),
          'processed_date.gt': Type.Optional(Type.String()),
          'processed_date.gte': Type.Optional(Type.String()),
          'processed_date.lt': Type.Optional(Type.String()),
          'processed_date.lte': Type.Optional(Type.String()),
          effective_date: Type.Optional(Type.String()),
          'effective_date.gt': Type.Optional(Type.String()),
          'effective_date.gte': Type.Optional(Type.String()),
          'effective_date.lt': Type.Optional(Type.String()),
          'effective_date.lte': Type.Optional(Type.String()),
          composite_ticker: Type.Optional(Type.String()),
          'composite_ticker.any_of': Type.Optional(Type.String()),
          'composite_ticker.gt': Type.Optional(Type.String()),
          'composite_ticker.gte': Type.Optional(Type.String()),
          'composite_ticker.lt': Type.Optional(Type.String()),
          'composite_ticker.lte': Type.Optional(Type.String()),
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
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'composite_ticker.asc' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_url: Type.Optional(
                      Type.String({
                        description: 'If present, this value can be used to fetch the next page.',
                      }),
                    ),
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
                    results: Type.Array(
                      Type.Object({
                        asset_class: Type.Optional(
                          Type.String({
                            description:
                              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                          }),
                        ),
                        category: Type.Optional(
                          Type.String({
                            description:
                              "The broad investment category that describes the ETF's investment focus and strategy.",
                          }),
                        ),
                        composite_ticker: Type.Optional(
                          Type.String({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          }),
                        ),
                        country: Type.Optional(
                          Type.String({
                            description: 'The specific country focus of the ETF, if applicable.',
                          }),
                        ),
                        credit_quality_rating: Type.Optional(
                          Type.String({
                            description: 'Credit quality rating for fixed income ETFs.',
                          }),
                        ),
                        description: Type.Optional(
                          Type.String({
                            description: 'The official name and description of the ETF product.',
                          }),
                        ),
                        development_class: Type.Optional(
                          Type.String({
                            description:
                              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                          }),
                        ),
                        duration: Type.Optional(
                          Type.String({
                            description: 'The duration characteristics for fixed income ETFs.',
                          }),
                        ),
                        effective_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        ),
                        esg: Type.Optional(
                          Type.String({
                            description: 'Environmental, Social, and Governance characteristics.',
                          }),
                        ),
                        exposure_mechanism: Type.Optional(
                          Type.String({ description: 'The mechanism used to achieve exposure.' }),
                        ),
                        factor: Type.Optional(
                          Type.String({
                            description: 'Factor exposure characteristics of the ETF.',
                          }),
                        ),
                        focus: Type.Optional(
                          Type.String({
                            description:
                              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                          }),
                        ),
                        hedge_reset: Type.Optional(
                          Type.String({
                            description: 'The frequency of hedge reset, if applicable.',
                          }),
                        ),
                        holdings_disclosure_frequency: Type.Optional(
                          Type.String({ description: 'How frequently holdings are disclosed.' }),
                        ),
                        inception_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date when this ETF was first launched and became available for trading.',
                          }),
                        ),
                        isin: Type.Optional(
                          Type.String({
                            description:
                              'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
                          }),
                        ),
                        issuer: Type.Optional(
                          Type.String({
                            description:
                              'The financial institution or fund company that created and sponsors this ETF.',
                          }),
                        ),
                        leverage_reset: Type.Optional(
                          Type.String({
                            description: 'The frequency of leverage reset, if applicable.',
                          }),
                        ),
                        leverage_style: Type.String({
                          description:
                            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
                        }),
                        levered_amount: Type.Optional(
                          Type.Number({
                            description:
                              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                          }),
                        ),
                        management_classification: Type.String({
                          description:
                            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
                        }),
                        management_style: Type.Optional(
                          Type.String({
                            description:
                              'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
                          }),
                        ),
                        maturity: Type.Optional(
                          Type.String({
                            description: 'The maturity profile for fixed income ETFs.',
                          }),
                        ),
                        objective: Type.Optional(
                          Type.String({
                            description: 'The primary investment objective of the ETF.',
                          }),
                        ),
                        primary_benchmark: Type.Optional(
                          Type.String({
                            description:
                              'The main index or benchmark that this ETF is designed to track or replicate.',
                          }),
                        ),
                        processed_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        product_type: Type.String({
                          description:
                            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
                        }),
                        rebalance_frequency: Type.Optional(
                          Type.String({
                            description: 'How frequently the ETF rebalances its holdings.',
                          }),
                        ),
                        reconstitution_frequency: Type.Optional(
                          Type.String({
                            description: 'How frequently the index is reconstituted.',
                          }),
                        ),
                        region: Type.Optional(
                          Type.String({
                            description:
                              'The geographic region or area of the world where the ETF concentrates its investments.',
                          }),
                        ),
                        secondary_objective: Type.Optional(
                          Type.String({
                            description: 'The secondary investment objective, if applicable.',
                          }),
                        ),
                        selection_methodology: Type.Optional(
                          Type.String({
                            description: 'The methodology used to select securities.',
                          }),
                        ),
                        selection_universe: Type.Optional(
                          Type.String({
                            description: 'The universe from which securities are selected.',
                          }),
                        ),
                        strategic_focus: Type.Optional(
                          Type.String({
                            description: 'The strategic investment focus of the ETF.',
                          }),
                        ),
                        targeted_focus: Type.Optional(
                          Type.String({ description: 'The targeted investment focus of the ETF.' }),
                        ),
                        tax_classification: Type.Optional(
                          Type.String({
                            description:
                              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                          }),
                        ),
                        us_code: Type.Optional(
                          Type.String({
                            description:
                              'A unique identifier code that identifies this ETF in US markets.',
                          }),
                        ),
                        weighting_methodology: Type.Optional(
                          Type.String({ description: 'The methodology used to weight holdings.' }),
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
                    request_id: Type.String({
                      description: 'A request id assigned by the server.',
                    }),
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          processed_date: Type.Optional(Type.String()),
          'processed_date.gt': Type.Optional(Type.String()),
          'processed_date.gte': Type.Optional(Type.String()),
          'processed_date.lt': Type.Optional(Type.String()),
          'processed_date.lte': Type.Optional(Type.String()),
          effective_date: Type.Optional(Type.String()),
          'effective_date.gt': Type.Optional(Type.String()),
          'effective_date.gte': Type.Optional(Type.String()),
          'effective_date.lt': Type.Optional(Type.String()),
          'effective_date.lte': Type.Optional(Type.String()),
          composite_ticker: Type.Optional(Type.String()),
          'composite_ticker.any_of': Type.Optional(Type.String()),
          'composite_ticker.gt': Type.Optional(Type.String()),
          'composite_ticker.gte': Type.Optional(Type.String()),
          'composite_ticker.lt': Type.Optional(Type.String()),
          'composite_ticker.lte': Type.Optional(Type.String()),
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
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ default: 'composite_ticker.asc' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
