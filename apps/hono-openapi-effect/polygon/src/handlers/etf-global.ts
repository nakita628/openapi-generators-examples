import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                        composite_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          }),
                        ),
                        effective_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        ),
                        processed_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        quant_composite_behavioral: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Behavioral analysis score measuring investor psychology and market behavior patterns.',
                          }),
                        ),
                        quant_composite_fundamental: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Overall fundamental analysis score combining P/E, P/CF, P/B, and dividend yield metrics.',
                          }),
                        ),
                        quant_composite_global: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Overall global theme score combining sector and country analysis for macro investment views.',
                          }),
                        ),
                        quant_composite_quality: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Overall quality assessment score combining liquidity, diversification, and issuing firm factors.',
                          }),
                        ),
                        quant_composite_sentiment: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Overall market sentiment score combining put/call ratios, short interest, and implied volatility.',
                          }),
                        ),
                        quant_composite_technical: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Combined technical analysis score aggregating short, intermediate, and long-term technical factors.',
                          }),
                        ),
                        quant_fundamental_div: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "Fundamental analysis score based on dividend yields of the ETF's underlying securities.",
                          }),
                        ),
                        quant_fundamental_pb: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "Fundamental analysis score based on price-to-book value ratios of the ETF's holdings.",
                          }),
                        ),
                        quant_fundamental_pcf: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "Fundamental analysis score based on price-to-cash-flow ratios of the ETF's underlying assets.",
                          }),
                        ),
                        quant_fundamental_pe: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "Fundamental analysis score based on price-to-earnings ratios of the ETF's underlying holdings.",
                          }),
                        ),
                        quant_global_country: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Quantitative score analyzing global country themes and country-specific market factors.',
                          }),
                        ),
                        quant_global_sector: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Quantitative score analyzing global sector themes and sector-specific performance factors.',
                          }),
                        ),
                        quant_grade: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Letter grade summarizing the ETF's overall quantitative assessment, where A = 71-100, B = 56-70, etc.",
                          }),
                        ),
                        quant_quality_diversification: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Quality assessment score evaluating the diversification benefits and risk distribution of the ETF.',
                          }),
                        ),
                        quant_quality_firm: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "Quality assessment score evaluating the reputation and capabilities of the ETF's issuing firm.",
                          }),
                        ),
                        quant_quality_liquidity: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Quality assessment score measuring the liquidity characteristics and trading ease of the ETF.',
                          }),
                        ),
                        quant_sentiment_iv: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Market sentiment score derived from implied volatility levels in options markets.',
                          }),
                        ),
                        quant_sentiment_pc: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Market sentiment score derived from put/call option ratios and options activity.',
                          }),
                        ),
                        quant_sentiment_si: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Market sentiment score based on short interest levels and short selling activity.',
                          }),
                        ),
                        quant_technical_it: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Intermediate-term technical analysis score evaluating medium-term price trends.',
                          }),
                        ),
                        quant_technical_lt: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Long-term technical analysis score assessing extended price trend patterns.',
                          }),
                        ),
                        quant_technical_st: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Short-term technical analysis score based on recent price movements and trading patterns.',
                          }),
                        ),
                        quant_total_score: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "ETF Global's comprehensive quantitative analysis score combining all quantitative factors.",
                          }),
                        ),
                        reward_score: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "ETF Global's proprietary Green Diamond score measuring the potential reward and return prospects of the ETF.",
                          }),
                        ),
                        risk_country: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "A component score assessing country-specific risks based on the ETF's geographic exposure.",
                          }),
                        ),
                        risk_deviation: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'A component score measuring how much the ETF deviates from expected performance.',
                          }),
                        ),
                        risk_efficiency: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'A component score assessing the operational efficiency and cost-effectiveness of the ETF.',
                          }),
                        ),
                        risk_liquidity: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'A component score measuring the liquidity risk and ease of trading the ETF.',
                          }),
                        ),
                        risk_structure: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "A component score evaluating risks related to the ETF's structural design and mechanics.",
                          }),
                        ),
                        risk_total_score: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "ETF Global's proprietary Red Diamond overall risk assessment score for the ETF.",
                          }),
                        ),
                        risk_volatility: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "A component score measuring the volatility risk of the ETF's price movements.",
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          risk_total_score: Schema.optionalKey(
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
          'risk_total_score.gt': Schema.optionalKey(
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
          'risk_total_score.gte': Schema.optionalKey(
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
          'risk_total_score.lt': Schema.optionalKey(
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
          'risk_total_score.lte': Schema.optionalKey(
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
          reward_score: Schema.optionalKey(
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
          'reward_score.gt': Schema.optionalKey(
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
          'reward_score.gte': Schema.optionalKey(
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
          'reward_score.lt': Schema.optionalKey(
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
          'reward_score.lte': Schema.optionalKey(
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
          quant_total_score: Schema.optionalKey(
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
          'quant_total_score.gt': Schema.optionalKey(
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
          'quant_total_score.gte': Schema.optionalKey(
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
          'quant_total_score.lt': Schema.optionalKey(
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
          'quant_total_score.lte': Schema.optionalKey(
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
          quant_grade: Schema.optionalKey(Schema.String),
          'quant_grade.any_of': Schema.optionalKey(Schema.String),
          'quant_grade.gt': Schema.optionalKey(Schema.String),
          'quant_grade.gte': Schema.optionalKey(Schema.String),
          'quant_grade.lt': Schema.optionalKey(Schema.String),
          'quant_grade.lte': Schema.optionalKey(Schema.String),
          quant_composite_technical: Schema.optionalKey(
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
          'quant_composite_technical.gt': Schema.optionalKey(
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
          'quant_composite_technical.gte': Schema.optionalKey(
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
          'quant_composite_technical.lt': Schema.optionalKey(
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
          'quant_composite_technical.lte': Schema.optionalKey(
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
          quant_composite_sentiment: Schema.optionalKey(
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
          'quant_composite_sentiment.gt': Schema.optionalKey(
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
          'quant_composite_sentiment.gte': Schema.optionalKey(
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
          'quant_composite_sentiment.lt': Schema.optionalKey(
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
          'quant_composite_sentiment.lte': Schema.optionalKey(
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
          quant_composite_behavioral: Schema.optionalKey(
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
          'quant_composite_behavioral.gt': Schema.optionalKey(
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
          'quant_composite_behavioral.gte': Schema.optionalKey(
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
          'quant_composite_behavioral.lt': Schema.optionalKey(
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
          'quant_composite_behavioral.lte': Schema.optionalKey(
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
          quant_composite_fundamental: Schema.optionalKey(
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
          'quant_composite_fundamental.gt': Schema.optionalKey(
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
          'quant_composite_fundamental.gte': Schema.optionalKey(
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
          'quant_composite_fundamental.lt': Schema.optionalKey(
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
          'quant_composite_fundamental.lte': Schema.optionalKey(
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
          quant_composite_global: Schema.optionalKey(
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
          'quant_composite_global.gt': Schema.optionalKey(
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
          'quant_composite_global.gte': Schema.optionalKey(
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
          'quant_composite_global.lt': Schema.optionalKey(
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
          'quant_composite_global.lte': Schema.optionalKey(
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
          quant_composite_quality: Schema.optionalKey(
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
          'quant_composite_quality.gt': Schema.optionalKey(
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
          'quant_composite_quality.gte': Schema.optionalKey(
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
          'quant_composite_quality.lt': Schema.optionalKey(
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
          'quant_composite_quality.lte': Schema.optionalKey(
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('composite_ticker.asc')),
          ),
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
                        asset_class: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The broad category of asset type, such as Equity, Corporate Bond, Municipal Bond, etc.',
                          }),
                        ),
                        composite_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The stock ticker symbol of the ETF that holds these constituent securities.',
                          }),
                        ),
                        constituent_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The full company or security name of the constituent holding.',
                          }),
                        ),
                        constituent_rank: Schema.Union([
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
                              'The rank of this constituent within the ETF for a given effective_date, ordered by weight (descending), market_value (descending), and constituent_ticker (ascending). A rank of 1 indicates the largest holding.',
                          }),
                        constituent_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The stock ticker symbol of the individual security held within the ETF.',
                          }),
                        ),
                        country_of_exchange: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The country where the exchange that lists this constituent security is located.',
                          }),
                        ),
                        currency_traded: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The local currency in which this constituent security is denominated and traded.',
                          }),
                        ),
                        effective_date: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({
                          description:
                            'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                        }),
                        exchange: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The name of the stock exchange where this constituent security is primarily traded.',
                          }),
                        ),
                        figi: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The Financial Instrument Global Identifier, an open standard for uniquely identifying financial instruments.',
                          }),
                        ),
                        isin: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The International Securities Identification Number, a global standard for identifying securities.',
                          }),
                        ),
                        market_value: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total market value of this constituent position held by the ETF.',
                          }),
                        ),
                        processed_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        security_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The specific classification of security type using ETF Global's taxonomy, such as Common Equity, Domestic, Global, etc.",
                          }),
                        ),
                        sedol: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The Stock Exchange Daily Official List code, primarily used for securities trading in the UK.',
                          }),
                        ),
                        shares_held: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The number of shares of this constituent security that the ETF currently owns.',
                          }),
                        ),
                        us_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A unique identifier code for the constituent security in US markets.',
                          }),
                        ),
                        weight: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The constituent's weight in the ETF's portfolio, as a decimal fraction (0.0789 = 7.89%). Short positions are negative. For most funds the weights sum to about 1; leveraged and inverse funds vary. A few constituents have no weight, so a sum can fall short.",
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
          constituent_ticker: Schema.optionalKey(Schema.String),
          'constituent_ticker.any_of': Schema.optionalKey(Schema.String),
          'constituent_ticker.gt': Schema.optionalKey(Schema.String),
          'constituent_ticker.gte': Schema.optionalKey(Schema.String),
          'constituent_ticker.lt': Schema.optionalKey(Schema.String),
          'constituent_ticker.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          us_code: Schema.optionalKey(Schema.String),
          'us_code.any_of': Schema.optionalKey(Schema.String),
          'us_code.gt': Schema.optionalKey(Schema.String),
          'us_code.gte': Schema.optionalKey(Schema.String),
          'us_code.lt': Schema.optionalKey(Schema.String),
          'us_code.lte': Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          'isin.any_of': Schema.optionalKey(Schema.String),
          'isin.gt': Schema.optionalKey(Schema.String),
          'isin.gte': Schema.optionalKey(Schema.String),
          'isin.lt': Schema.optionalKey(Schema.String),
          'isin.lte': Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          'figi.any_of': Schema.optionalKey(Schema.String),
          'figi.gt': Schema.optionalKey(Schema.String),
          'figi.gte': Schema.optionalKey(Schema.String),
          'figi.lt': Schema.optionalKey(Schema.String),
          'figi.lte': Schema.optionalKey(Schema.String),
          sedol: Schema.optionalKey(Schema.String),
          'sedol.any_of': Schema.optionalKey(Schema.String),
          'sedol.gt': Schema.optionalKey(Schema.String),
          'sedol.gte': Schema.optionalKey(Schema.String),
          'sedol.lt': Schema.optionalKey(Schema.String),
          'sedol.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('composite_ticker.asc')),
          ),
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
                        composite_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The stock ticker symbol used to identify this ETF on exchanges.',
                          }),
                        ),
                        effective_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        ),
                        fund_flow: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The net daily capital flow into or out of the ETF through the creation and redemption process, where positive values indicate inflows and negative values indicate outflows.',
                          }),
                        ),
                        nav: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The net asset value per share, representing the per-share value of the ETF's underlying holdings.",
                          }),
                        ),
                        processed_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        shares_outstanding: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total number of ETF shares currently issued and outstanding in the market.',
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('composite_ticker.asc')),
          ),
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
                        administrator: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The administrator of the ETF.' }),
                        ),
                        advisor: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The investment advisor of the ETF.',
                          }),
                        ),
                        asset_class: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                          }),
                        ),
                        aum: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total assets under management, representing the current market value of all assets held by the ETF.',
                          }),
                        ),
                        avg_daily_trading_volume: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The average number of shares traded daily over the past month, indicating liquidity and investor interest.',
                          }),
                        ),
                        bid_ask_spread: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The average intraday bid-ask spread as a percentage, calculated by dividing the spread by the lowest ask price sampled during the day.',
                          }),
                        ),
                        call_volume: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Call options volume.' }),
                        ),
                        category: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The broad investment category that describes the ETF's investment focus and strategy.",
                          }),
                        ),
                        composite_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          }),
                        ),
                        coupon_exposure: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ key: Schema.String, value: Schema.Number }),
                          ).annotate({
                            description: 'Coupon exposure breakdown for fixed income ETFs.',
                          }),
                        ),
                        creation_fee: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The fee for creating new shares of the ETF.',
                          }),
                        ),
                        creation_unit_size: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The size of creation units for the ETF.',
                          }),
                        ),
                        currency_exposure: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ key: Schema.String, value: Schema.Number }),
                          ).annotate({ description: 'Currency exposure breakdown of the ETF.' }),
                        ),
                        custodian: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The custodian of the ETF assets.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The official name and description of the ETF product.',
                          }),
                        ),
                        development_class: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                          }),
                        ),
                        discount_premium: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Discount or premium to net asset value.',
                          }),
                        ),
                        distribution_frequency: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'How frequently the ETF makes distributions.',
                          }),
                        ),
                        distributor: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The distributor of the ETF.' }),
                        ),
                        effective_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        ),
                        fee_waivers: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Any fee waivers applied to the ETF.',
                          }),
                        ),
                        fiscal_year_end: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The fiscal year end date for the ETF.',
                          }),
                        ),
                        focus: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                          }),
                        ),
                        futures_commission_merchant: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The futures commission merchant, if applicable.',
                          }),
                        ),
                        geographic_exposure: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ key: Schema.String, value: Schema.Number }),
                          ).annotate({ description: 'Geographic exposure breakdown of the ETF.' }),
                        ),
                        inception_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date when this ETF was first launched and became available for trading.',
                          }),
                        ),
                        industry_exposure: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ key: Schema.String, value: Schema.Number }),
                          ).annotate({ description: 'Industry exposure breakdown of the ETF.' }),
                        ),
                        industry_group_exposure: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ key: Schema.String, value: Schema.Number }),
                          ).annotate({
                            description: 'Industry group exposure breakdown of the ETF.',
                          }),
                        ),
                        issuer: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The financial institution or fund company that created and sponsors this ETF.',
                          }),
                        ),
                        lead_market_maker: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The lead market maker for the ETF.',
                          }),
                        ),
                        leverage_style: Schema.String.annotate({
                          description:
                            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
                        }),
                        levered_amount: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                          }),
                        ),
                        listing_exchange: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The primary exchange where the ETF is listed.',
                          }),
                        ),
                        management_classification: Schema.String.annotate({
                          description:
                            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
                        }),
                        management_fee: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              "The annual fee charged by the fund manager for managing the ETF's portfolio and operations.",
                          }),
                        ),
                        maturity_exposure: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ key: Schema.String, value: Schema.Number }),
                          ).annotate({
                            description: 'Maturity exposure breakdown for fixed income ETFs.',
                          }),
                        ),
                        net_expenses: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Net expenses after waivers.' }),
                        ),
                        num_holdings: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Number of holdings in the ETF.' }),
                        ),
                        options_available: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description: 'Availability of options on the ETF.',
                          }),
                        ),
                        options_volume: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Options trading volume for the ETF.',
                          }),
                        ),
                        other_expenses: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Other expenses charged by the ETF.',
                          }),
                        ),
                        portfolio_manager: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The portfolio manager of the ETF.',
                          }),
                        ),
                        primary_benchmark: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The main index or benchmark that this ETF is designed to track or replicate.',
                          }),
                        ),
                        processed_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        product_type: Schema.String.annotate({
                          description:
                            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
                        }),
                        put_call_ratio: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Put/call ratio for options on the ETF.',
                          }),
                        ),
                        put_volume: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Put options volume.' }),
                        ),
                        region: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The geographic region or area of the world where the ETF concentrates its investments.',
                          }),
                        ),
                        sector_exposure: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ key: Schema.String, value: Schema.Number }),
                          ).annotate({ description: 'Sector exposure breakdown of the ETF.' }),
                        ),
                        short_interest: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Short interest in the ETF.' }),
                        ),
                        subadvisor: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The subadvisor of the ETF, if applicable.',
                          }),
                        ),
                        subindustry_exposure: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ key: Schema.String, value: Schema.Number }),
                          ).annotate({
                            description: 'Sub-industry exposure breakdown of the ETF.',
                          }),
                        ),
                        tax_classification: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                          }),
                        ),
                        total_expenses: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The total annual expense ratio of the ETF, including all fees and costs passed on to investors.',
                          }),
                        ),
                        transfer_agent: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The transfer agent for the ETF.',
                          }),
                        ),
                        trustee: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The trustee of the ETF.' }),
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('composite_ticker.asc')),
          ),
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
                        asset_class: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The primary type of assets held by the ETF, such as equities, bonds, commodities, or other securities.',
                          }),
                        ),
                        category: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The broad investment category that describes the ETF's investment focus and strategy.",
                          }),
                        ),
                        composite_ticker: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The stock ticker symbol used to identify this ETF product on exchanges.',
                          }),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The specific country focus of the ETF, if applicable.',
                          }),
                        ),
                        credit_quality_rating: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Credit quality rating for fixed income ETFs.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The official name and description of the ETF product.',
                          }),
                        ),
                        development_class: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The economic development classification of the markets the ETF invests in, such as developed, emerging, or frontier markets.',
                          }),
                        ),
                        duration: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The duration characteristics for fixed income ETFs.',
                          }),
                        ),
                        effective_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when the information was accurate or valid; some issuers, such as Vanguard, release their data on a delay, so the effective_date can be several weeks earlier than the processed_date.',
                          }),
                        ),
                        esg: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Environmental, Social, and Governance characteristics.',
                          }),
                        ),
                        exposure_mechanism: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The mechanism used to achieve exposure.',
                          }),
                        ),
                        factor: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Factor exposure characteristics of the ETF.',
                          }),
                        ),
                        focus: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The specific investment focus or exposure that the ETF provides, such as sector, geography, or investment style.',
                          }),
                        ),
                        hedge_reset: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The frequency of hedge reset, if applicable.',
                          }),
                        ),
                        holdings_disclosure_frequency: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'How frequently holdings are disclosed.',
                          }),
                        ),
                        inception_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date when this ETF was first launched and became available for trading.',
                          }),
                        ),
                        isin: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The International Securities Identification Number, a global standard code for uniquely identifying this ETF worldwide.',
                          }),
                        ),
                        issuer: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The financial institution or fund company that created and sponsors this ETF.',
                          }),
                        ),
                        leverage_reset: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The frequency of leverage reset, if applicable.',
                          }),
                        ),
                        leverage_style: Schema.String.annotate({
                          description:
                            "Indicates whether the ETF uses leverage to amplify returns ('leveraged'), or does not use leverage ('unleveraged').",
                        }),
                        levered_amount: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The leverage multiplier applied by the ETF, where positive numbers indicate leveraged exposure and negative numbers indicate inverse exposure.',
                          }),
                        ),
                        management_classification: Schema.String.annotate({
                          description:
                            'Defines whether an ETF is considered active under SEC rules, with managers making investment decisions, or passive, tracking an index.',
                        }),
                        management_style: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Indicates whether an ETF is managed actively or passively, and the level of transparency or replication method used.',
                          }),
                        ),
                        maturity: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The maturity profile for fixed income ETFs.',
                          }),
                        ),
                        objective: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The primary investment objective of the ETF.',
                          }),
                        ),
                        primary_benchmark: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The main index or benchmark that this ETF is designed to track or replicate.',
                          }),
                        ),
                        processed_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'The date showing when ETF Global received and processed the data.',
                          }),
                        ),
                        product_type: Schema.String.annotate({
                          description:
                            "Indicates whether the product is an Exchange-Traded Note ('etn') or an Exchange-Traded Fund ('etf').",
                        }),
                        rebalance_frequency: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'How frequently the ETF rebalances its holdings.',
                          }),
                        ),
                        reconstitution_frequency: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'How frequently the index is reconstituted.',
                          }),
                        ),
                        region: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The geographic region or area of the world where the ETF concentrates its investments.',
                          }),
                        ),
                        secondary_objective: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The secondary investment objective, if applicable.',
                          }),
                        ),
                        selection_methodology: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The methodology used to select securities.',
                          }),
                        ),
                        selection_universe: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The universe from which securities are selected.',
                          }),
                        ),
                        strategic_focus: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The strategic investment focus of the ETF.',
                          }),
                        ),
                        targeted_focus: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The targeted investment focus of the ETF.',
                          }),
                        ),
                        tax_classification: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The tax structure of the ETF, determining whether investors receive 1099 or K1 tax forms (RIC, Partnership, or UIT).',
                          }),
                        ),
                        us_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A unique identifier code that identifies this ETF in US markets.',
                          }),
                        ),
                        weighting_methodology: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The methodology used to weight holdings.',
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
      tags: ['etfglobal'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processed_date: Schema.optionalKey(Schema.String),
          'processed_date.gt': Schema.optionalKey(Schema.String),
          'processed_date.gte': Schema.optionalKey(Schema.String),
          'processed_date.lt': Schema.optionalKey(Schema.String),
          'processed_date.lte': Schema.optionalKey(Schema.String),
          effective_date: Schema.optionalKey(Schema.String),
          'effective_date.gt': Schema.optionalKey(Schema.String),
          'effective_date.gte': Schema.optionalKey(Schema.String),
          'effective_date.lt': Schema.optionalKey(Schema.String),
          'effective_date.lte': Schema.optionalKey(Schema.String),
          composite_ticker: Schema.optionalKey(Schema.String),
          'composite_ticker.any_of': Schema.optionalKey(Schema.String),
          'composite_ticker.gt': Schema.optionalKey(Schema.String),
          'composite_ticker.gte': Schema.optionalKey(Schema.String),
          'composite_ticker.lt': Schema.optionalKey(Schema.String),
          'composite_ticker.lte': Schema.optionalKey(Schema.String),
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
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('composite_ticker.asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
