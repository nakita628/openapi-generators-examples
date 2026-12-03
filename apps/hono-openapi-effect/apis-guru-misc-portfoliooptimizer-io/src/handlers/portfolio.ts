import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio/analysis/alpha',
    describeRoute({
      description:
        'Compute the Jensen’s alpha of one or several portfolio(s) in the Capital Asset Pricing Model (CAPM).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution  \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: "Computed Jensen's alpha of one portfolio",
                  value: { portfolios: [{ portfolioAlpha: -0.0006332179930795853 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioAlpha: Schema.Number.annotate({
                          description:
                            "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Alpha',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            benchmarkReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The risk free rate, assumed to be constant for any time t',
              }),
            ),
          }),
          Schema.Struct({
            benchmarkReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeReturns: Schema.optionalKey(
              Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
                }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/beta',
    describeRoute({
      description:
        'Compute the beta of one or several portfolio(s) in the Capital Asset Pricing Model (CAPM).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution  \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed beta of one portfolio',
                  value: { portfolios: [{ portfolioBeta: 0.9169550173010382 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioBeta: Schema.Number.annotate({
                          description:
                            'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Beta',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            benchmarkReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The risk free rate, assumed to be constant for any time t',
              }),
            ),
          }),
          Schema.Struct({
            benchmarkReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeReturns: Schema.optionalKey(
              Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
                }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/conditional-value-at-risk',
    describeRoute({
      description:
        'Compute the conditional value at risk of one or several portfolio(s) from portfolio values.\n\nReferences\n* [Wikipedia, Value at risk](https://en.wikipedia.org/wiki/Value_at_risk)\n* [Acerbi, C. and Tasche, D. (2002), Expected Shortfall: A Natural Coherent Alternative to Value at Risk. Economic Notes, 31: 379-388](https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0300.00091)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed conditional value at risk of a portfolio',
                  value: { portfolios: [{ portfolioConditionalValueAtRisk: 0.17647058823529413 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioConditionalValueAtRisk: Schema.Number.annotate({
                          description: 'The conditional value at risk of the portfolio',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Conditional Value At Risk',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alpha: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1)).annotate({
            description: 'The conditional value at risk level',
          }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/contributions/return',
    describeRoute({
      description:
        'Perform a return contribution analysis of one or several portfolio(s), optionally using groups of assets.\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Computed the return contributions of 3 assets and 2 groups of assets',
                  value: {
                    portfolios: [
                      {
                        assetsGroupsReturnContributions: [0.0025, 0.00625],
                        assetsReturnContributions: [0.005, -0.0025, 0.00625],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        assetsGroupsReturnContributions: Schema.optionalKey(
                          Schema.Array(Schema.Number)
                            .check(Schema.isMinLength(1))
                            .annotate({
                              description:
                                'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
                            }),
                        ),
                        assetsReturnContributions: Schema.Array(Schema.Number)
                          .check(Schema.isMinLength(1))
                          .annotate({
                            description:
                              'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
                          }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return Contributions',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The number of assets',
          }),
          assetsGroups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                .check(Schema.isMinLength(2), Schema.isUnique())
                .annotate({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
                }),
            ).check(Schema.isMinLength(1)),
          ),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/contributions/risk',
    describeRoute({
      description:
        'Perform a risk contribution analysis of one or several portfolio(s), optionally using groups of assets.\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed the risk contributions of 3 assets',
                  value: {
                    portfolios: [
                      {
                        assetsRiskContributions: [
                          0.0004969039949999533, 0.00012422599874998834, 0.049690399499995326,
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        assetsGroupsRiskContributions: Schema.optionalKey(
                          Schema.Array(Schema.Number)
                            .check(Schema.isMinLength(1))
                            .annotate({
                              description:
                                'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
                            }),
                        ),
                        assetsRiskContributions: Schema.Array(Schema.Number)
                          .check(Schema.isMinLength(1))
                          .annotate({
                            description:
                              'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
                          }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Risk Contributions',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsGroups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                .check(Schema.isMinLength(2), Schema.isUnique())
                .annotate({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
                }),
            ).check(Schema.isMinLength(1)),
          ),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/correlation-spectrum',
    describeRoute({
      description:
        'Compute the correlation spectrum of one or several portfolio(s).\n\nReferences\n* [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed correlation spectrum of a portfolio',
                  value: {
                    portfolios: [
                      {
                        portfolioCorrelationSpectrum: [
                          0.9543679526112243, 0.5767242991086425, 0.9573818866065777,
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioCorrelationSpectrum: Schema.Array(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(-1),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        )
                          .check(Schema.isMinLength(2))
                          .annotate({ description: 'The correlation spectrum of the portfolio' }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Correlation Spectrum',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description: 'The number of assets',
            }),
            assetsCovarianceMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          Schema.Struct({
            assets: Schema.Array(
              Schema.Struct({
                assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/diversification-ratio',
    describeRoute({
      description:
        'Compute the diversification ratio of one or several portfolio(s).\n\nReferences\n* [Yves Choueifaty and Yves Coignard, Toward Maximum Diversification, The Journal of Portfolio Management Fall 2008, 35 (1) 40-51](https://doi.org/10.3905/JPM.2008.35.1.40)\n* [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed diversification ratio of a portfolio',
                  value: { portfolios: [{ portfolioDiversificationRatio: 1.2909944487358058 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioDiversificationRatio: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({ description: 'The diversification ratio of the portfolio' }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Diversification Ratio',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description: 'The number of assets',
            }),
            assetsCovarianceMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          Schema.Struct({
            assets: Schema.Array(
              Schema.Struct({
                assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/drawdowns',
    describeRoute({
      description:
        'Compute the drawdown function - also called the underwater equity curve -, as well as the worst 10 drawdowns of one or several portfolio(s).\n\nReferences\n* [Wikipedia, Drawdown](https://en.wikipedia.org/wiki/Drawdown_(economics))        \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Computed a maximum drawdown of 30%, which began in the third period, which reached its bottom in the sixth period, and which is not ended yet',
                  value: {
                    portfolios: [
                      {
                        portfolioDrawdowns: [0, 0.05, 0, 0.1, 0.15, 0.3],
                        portfolioWorstDrawdowns: [
                          {
                            drawdownBottom: 6,
                            drawdownDepth: 0.3,
                            drawdownEnd: 0,
                            drawdownStart: 3,
                          },
                          {
                            drawdownBottom: 2,
                            drawdownDepth: 0.05,
                            drawdownEnd: 3,
                            drawdownStart: 1,
                          },
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioDrawdowns: Schema.Array(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                        )
                          .check(Schema.isMinLength(1))
                          .annotate({
                            description:
                              'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
                          }),
                        portfolioWorstDrawdowns: Schema.Array(
                          Schema.Struct({
                            drawdownBottom: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                            ),
                            drawdownDepth: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                            drawdownEnd: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                            ),
                            drawdownStart: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                            ),
                          }),
                        ).check(Schema.isMinLength(1)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Drawdowns',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0))).annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/effective-number-of-bets',
    describeRoute({
      description:
        'Compute the effective number of bets of one or several portfolio(s).\n\nReferences\n* [Meucci, Attilio and Santangelo, Alberto and Deguest, Romain, Risk Budgeting and Diversification Based on Optimized Uncorrelated Factors (November 10, 2015)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2276632)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed effective number of bets of a portfolio of 3 assets',
                  value: { portfolios: [{ portfolioEffectiveNumberOfBets: 2.3564325389900276 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioEffectiveNumberOfBets: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({
                          description: 'The effective number of bets of the portfolio',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Effective Number of Bets',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          factorsExtractionMethod: Schema.Literals([
            'principalComponentAnalysis',
            'exactMinimumLinearTorsion',
            'approximateMinimumLinearTorsion',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('exactMinimumLinearTorsion')))
            .annotate({
              description:
                'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
            }),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/factors/exposures',
    describeRoute({
      description:
        'Compute the exposures of one or several portfolio(s) to a set of factors, using a returns-based linear regression analysis.\n\nReferences\n* [Measuring Factor Exposures: Uses and Abuses, Ronen Israel and Adrienne Ross, The Journal of Alternative Investments Summer 2017, 20 (1) 10-25](https://jai.pm-research.com/content/20/1/10.short) \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed exposures of one portfolio to two factors',
                  value: {
                    portfolios: [
                      {
                        portfolioAlpha: -0.000017563172006410804,
                        portfolioBetas: [3.083191766752847, 2.17931822921701],
                        portfolioRSquared: 1,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioAlpha: Schema.Number.annotate({
                          description:
                            'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
                        }),
                        portfolioBetas: Schema.Array(Schema.Number)
                          .check(Schema.isMinLength(1))
                          .annotate({
                            description:
                              'The portfolio betas, which correspond to the portfolio factor exposures',
                          }),
                        portfolioRSquared: Schema.Number.annotate({
                          description:
                            'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Factor Exposures',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            factors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  factorReturns: Schema.Array(Schema.Number)
                    .check(Schema.isMinLength(2))
                    .annotate({
                      description:
                        'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
                    }),
                }),
              ).check(Schema.isMinLength(1)),
            ),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioReturns: Schema.Array(Schema.Number)
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['factorReturns'].every((key) => key in input))),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/mean-variance/efficient-frontier',
    describeRoute({
      description:
        'Compute the discretized mean-variance efficient frontier associated to a list of assets, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraint\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed 3 mean-variance efficient portfolios',
                  value: {
                    portfolios: [
                      {
                        assetsWeights: [0.8260869565217391, 0.17391304347826086],
                        portfolioReturn: 0.016956521739130433,
                        portfolioVolatility: 0.0463915284620315,
                      },
                      {
                        assetsWeights: [0.5130434782608696, 0.48695652173913045],
                        portfolioReturn: 0.02947826086956522,
                        portfolioVolatility: 0.05726369211623199,
                      },
                      {
                        assetsWeights: [0.2, 0.8],
                        portfolioReturn: 0.04200000000000001,
                        portfolioVolatility: 0.08160882305241265,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        assetsWeights: Schema.Array(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        )
                          .check(Schema.isMinLength(2))
                          .annotate({
                            description:
                              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                          }),
                        portfolioReturn: Schema.Number.annotate({
                          description: 'The arithmetic return of the portfolio',
                        }),
                        portfolioVolatility: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({ description: 'The volatility of the portfolio' }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mean-Variance Efficient Frontier',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description:
                'The number of portfolios to compute on the mean-variance efficient frontier',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/mean-variance/minimum-variance-frontier',
    describeRoute({
      description:
        'Compute the discretized mean-variance minimum variance frontier associated to a list of assets, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraint\n\n> This endpoint is similar to the endpoint [`/portfolio/analysis/mean-variance/efficient-frontier`](#post-/portfolio/analysis/mean-variance/efficient-frontier), because the mean-variance efficient frontier is the "top" portion of the mean-variance minimum variance frontier.\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed 4 mean-variance minimum variance portfolios',
                  value: {
                    portfolios: [
                      { assetsWeights: [1, 0], portfolioReturn: 0.01, portfolioVolatility: 0.05 },
                      {
                        assetsWeights: [0.7333333333333333, 0.2666666666666667],
                        portfolioReturn: 0.02066666666666667,
                        portfolioVolatility: 0.04744587559642156,
                      },
                      {
                        assetsWeights: [0.4666666666666667, 0.5333333333333333],
                        portfolioReturn: 0.03133333333333334,
                        portfolioVolatility: 0.06031399321697891,
                      },
                      {
                        assetsWeights: [0.2, 0.8],
                        portfolioReturn: 0.04200000000000001,
                        portfolioVolatility: 0.08160882305241265,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        assetsWeights: Schema.Array(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        )
                          .check(Schema.isMinLength(2))
                          .annotate({
                            description:
                              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                          }),
                        portfolioReturn: Schema.Number.annotate({
                          description: 'The arithmetic return of the portfolio',
                        }),
                        portfolioVolatility: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({ description: 'The volatility of the portfolio' }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mean-Variance Minimum Variance Frontier',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description:
                'The number of portfolios to compute on the mean-variance minimum variance frontier',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/return',
    describeRoute({
      description:
        'Compute the arithmetic return of one or several portfolio(s) from either:  \n* Portfolio assets arithmetic returns\n* Portfolio values\n\nReferences\n* [Wikipedia, Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Return)\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed arithmetic return of 2 portfolios',
                  value: { portfolios: [{ portfolioReturn: 0.01 }, { portfolioReturn: 0.05 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioReturn: Schema.Number.annotate({
                          description: 'The arithmetic return of the portfolio',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Arithmetic Return',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'The number of assets',
            }),
            assetsReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          Schema.Struct({
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/returns/average',
    describeRoute({
      description:
        'Compute the arithmetic average of the arithmetic return(s) of one or several portfolio(s).\n\nReferences\n* [Wikipedia, Arithmetic Average Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Arithmetic_average_rate_of_return)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed average arithmetic return of 1% for the first portfolio',
                  value: { portfolios: [{ portfolioAverageReturn: 0.01 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioAverageReturn: Schema.Number.annotate({
                          description: 'The arithmetic average return of the portfolio',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Arithmetic Average Return',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0))).annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio',
    describeRoute({
      description:
        'Compute the Sharpe ratio of one or several portfolio(s) from either:\n* Portfolio assets arithmetic returns and assets covariance matrix\n* Portfolio values\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed Sharpe ratio of a portfolio',
                  value: { portfolios: [{ portfolioSharpeRatio: -0.8835333925060923 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioSharpeRatio: Schema.Number.annotate({
                          description: 'The Sharpe ratio of the portfolio',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Sharpe Ratio',
      tags: ['Portfolio Analysis / Sharpe ratio'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description: 'The number of assets',
            }),
            assetsCovarianceMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
            assetsReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
          Schema.Struct({
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/bias-adjusted',
    describeRoute({
      description:
        'Compute the Sharpe ratio of one or several portfolio(s), adjusted for small sample bias.\n\nReferences\n* [Opdyke, J., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed bias-adjusted Sharpe ratio of a portfolio',
                  value: {
                    portfolios: [{ portfolioBiasAdjustedSharpeRatio: -0.8314248234836994 }],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioBiasAdjustedSharpeRatio: Schema.Number.annotate({
                          description: 'The bias-adjusted Sharpe ratio of the portfolio',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bias-Adjusted Sharpe Ratio',
      tags: ['Portfolio Analysis / Sharpe ratio'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(4))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/confidence-interval',
    describeRoute({
      description:
        'Build a confidence interval for the Sharpe ratio of one or several portfolio(s).\n\nReferences\n* [Opdyke, J.D., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example of a one-sided confidence interval': {
                  description: 'A one-sided lower confidence interval of a portfolio',
                  value: {
                    portfolios: [
                      { portfolioSharpeRatioConfidenceInterval: [null, 0.3309901925834179] },
                    ],
                  },
                },
                'Example of a two-sided confidence interval': {
                  description: 'A two-sided confidence interval of a portfolio',
                  value: {
                    portfolios: [
                      {
                        portfolioSharpeRatioConfidenceInterval: [
                          -2.2283045143292535, 0.46123772931706875,
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioSharpeRatioConfidenceInterval: Schema.Array(Schema.Number)
                          .check(Schema.isBetweenLength(2, 2))
                          .annotate({
                            description:
                              'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
                          }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Sharpe Ratio Confidence Interval',
      tags: ['Portfolio Analysis / Sharpe ratio'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confidenceIntervalType: Schema.Literals(['twoSided', 'lowerOneSided', 'upperOneSided'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('twoSided')))
            .annotate({ description: 'The type of confidence interval to build' }),
          confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
            .annotate({
              description:
                'The confidence level of the confidence interval to build, in percentage',
            }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(4))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic',
    describeRoute({
      description:
        'Compute the probabilistic Sharpe ratio of one or several portfolio(s).\n\nReferences\n* [Opdyke, J.D., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n* [Bailey, David H. and Lopez de Prado, Marcos, The Sharpe Ratio Efficient Frontier (April 1, 2012). Journal of Risk, Vol. 15, No. 2, Winter 2012/13](https://ssrn.com/abstract=1821643)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'The probabilistic Sharpe ratio of a portfolio',
                  value: {
                    portfolios: [{ portfolioProbabilisticSharpeRatio: 0.0452890775705429 }],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioProbabilisticSharpeRatio: Schema.Number.annotate({
                          description:
                            'The probabilistic Sharpe ratio of the portfolio, in percentage',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Probabilistic Sharpe Ratio',
      tags: ['Portfolio Analysis / Sharpe ratio'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            benchmarkSharpeRatio: Schema.Number.annotate({
              description:
                'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
          Schema.Struct({
            benchmarkValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(4))
              .annotate({
                description:
                  'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description:
                      'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    describeRoute({
      description:
        'Compute the minimum track record length of one or several portfolio(s).\n\nReferences\n* [Bailey, David H. and Lopez de Prado, Marcos, The Sharpe Ratio Efficient Frontier (April 1, 2012). Journal of Risk, Vol. 15, No. 2, Winter 2012/13](https://ssrn.com/abstract=1821643)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example of non-existing minimum track record length': {
                  description: 'Non-existing minimum track record length of a portfolio',
                  value: { portfolios: [{ portfolioSharpeRatioMinimumTrackRecordLength: null }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioSharpeRatioMinimumTrackRecordLength: Schema.Number.annotate({
                          description:
                            'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Minimum Track Record Length',
      tags: ['Portfolio Analysis / Sharpe ratio'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            benchmarkSharpeRatio: Schema.Number.annotate({
              description:
                'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            }),
            confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
              .annotate({
                description:
                  'The confidence level of the minimum track record length, in percentage',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
          Schema.StructWithRest(
            Schema.Struct({
              benchmarkValues: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description:
                      'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
                  }),
              ),
              confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
                .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
                .annotate({
                  description:
                    'The confidence level of the minimum track record length, in percentage',
                }),
              portfolios: Schema.Array(
                Schema.Struct({
                  portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                    .check(Schema.isMinLength(4))
                    .annotate({
                      description: 'portfolioValues[t] is the value of the portfolio at the time t',
                    }),
                }),
              ).check(Schema.isMinLength(1)),
              riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) => ['benchmarkSharpeRatio'].every((key) => key in input)),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/tracking-error',
    describeRoute({
      description:
        'Compute the tracking error between a benchmark and one or several portfolio(s).\n\nReferences\n* [Wikipedia, Tracking error](https://en.wikipedia.org/wiki/Tracking_error) \n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: "The computed tracking error using the example in Bacon's book",
                  value: { portfolios: [{ portfolioTrackingError: 0.00950648535942116 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioTrackingError: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({ description: 'The tracking error of the portfolio' }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Tracking Error',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          benchmarkReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/ulcer-index',
    describeRoute({
      description:
        'Compute the Ulcer Index of one or several portfolio(s).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed Ulcer Index of a portfolio',
                  value: { portfolios: [{ portfolioUlcerIndex: 0.14433756729740643 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioUlcerIndex: Schema.Number.annotate({
                          description: 'The Ulcer Index of the portfolio',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Ulcer Index',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/ulcer-performance-index',
    describeRoute({
      description:
        'Compute the Ulcer Performance Index of one or several portfolio(s).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed Ulcer Performance Index of a portfolio',
                  value: { portfolios: [{ portfolioUlcerPerformanceIndex: -0.45642249763676057 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioUlcerPerformanceIndex: Schema.Number.annotate({
                          description: 'The Ulcer Performance Index of the portfolio',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Ulcer Performance Index',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/value-at-risk',
    describeRoute({
      description:
        'Compute the value at risk of one or several portfolio(s) from portfolio values.\n\nReferences\n* [Wikipedia, Value at risk](https://en.wikipedia.org/wiki/Value_at_risk)\n* [Acerbi, C. and Tasche, D. (2002), Expected Shortfall: A Natural Coherent Alternative to Value at Risk. Economic Notes, 31: 379-388](https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0300.00091)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed value at risk of a portfolio',
                  value: { portfolios: [{ portfolioValueAtRisk: 0.17647058823529413 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioValueAtRisk: Schema.Number.annotate({
                          description: 'The value at risk of the portfolio',
                        }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Value At Risk',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alpha: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1)).annotate({
            description: 'The value at risk level',
          }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/volatility',
    describeRoute({
      description:
        'Compute the volatility (i.e., standard deviation) of one or several portfolio(s) from either:  \n* Portfolio assets covariance matrix\n* Portfolio values\n\nReferences\n* [Wikipedia, Standard Deviation](https://en.wikipedia.org/wiki/Standard_deviation#Finance)\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed volatility of 2 portfolios',
                  value: {
                    portfolios: [{ portfolioVolatility: 0.05 }, { portfolioVolatility: 0.1 }],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioVolatility: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({ description: 'The volatility of the portfolio' }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Volatility',
      tags: ['Portfolio Analysis'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description: 'The number of assets',
            }),
            assetsCovarianceMatrix: Schema.Array(
              Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                assetsWeights: Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                )
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description:
                      'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
          Schema.Struct({
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(2))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/investable',
    describeRoute({
      description:
        'Compute an investable portfolio as close as possible, in terms of assets weights, to a desired portfolio, taking into account:\n* The desired assets weights\n* The desired assets groups weights\n* The desired maximum assets groups weights\n* The prices of the assets\n* The portfolio value\n* The requirement to purchase some assets by round lots or by odd lots\n* The possibility to purchase some assets by a fractional quantity of shares\n* The requirement to purchase a minimum number of shares, or a minimum monetary value, for some assets\n\nReferences\n* [Steiner, Andreas, Accuracy and Rounding in Portfolio Construction](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2261131)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example (groups weights)': {
                  description: 'Computed investable portfolio with 4 assets not fully invested',
                  value: { assetsPositions: [200, 80, 20, 4], assetsWeights: [0.2, 0.2, 0.2, 0.2] },
                },
                'Example (no groups weights)': {
                  description: 'Computed investable portfolio with 3 assets fully invested',
                  value: { assetsPositions: [50, 240, 7], assetsWeights: [0.05, 0.6, 0.35] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsPositions: Schema.Array(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsPositions[i] is the number of shares of the asset i in the portfolio',
                      }),
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Investable Portfolio',
      tags: ['Portfolio Construction'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsGroups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                .check(Schema.isMinLength(2), Schema.isUnique())
                .annotate({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
                }),
            ).check(Schema.isMinLength(1)),
          ),
          assetsGroupsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
              }),
          ),
          assetsMinimumNotionalValues: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).pipe(
              Schema.withDecodingDefault(Effect.succeed(0)),
            ),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
            }),
          assetsMinimumPositions: Schema.Array(
            Schema.Number.check(Schema.isGreaterThan(0)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
            }),
          assetsPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsPrices[i] is the price of the asset i' }),
          assetsSizeLots: Schema.Array(
            Schema.Number.check(Schema.isGreaterThan(0)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
            }),
          assetsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
              }),
          ),
          maximumAssetsGroupsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
              }),
          ),
          portfolioValue: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
            description: 'The monetary value of the portfolio',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/mimicking',
    describeRoute({
      description:
        'Construct a portfolio as close as possible, in terms of returns, to a benchmark, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences \n* Konstantinos Benidis, Yiyong Feng, Daniel P. Palomar, Optimization Methods for Financial Index Tracking: From Theory to Practice, now publishers Inc (7 juin 2018)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Constructed mimicking portfolio is invested equally in the 2 assets',
                  value: { assetsWeights: [0.5, 0.5] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mimicking Portfolio',
      tags: ['Portfolio Construction'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                }),
            }),
          ).check(Schema.isMinLength(2)),
          benchmarkReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
            }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/random',
    describeRoute({
      description:
        'Construct one or several random portfolio(s), optionally subject to:       \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\n> Because of the nature of the endpoint, subsequent calls with the same input data will result in different output data.\n\nReferences\n* [William Thornton Shaw, Monte Carlo Portfolio Optimization for General Investor Risk-Return Objectives and Arbitrary Return Distributions: A Solution for Long-Only Portfolios](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1680224)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Constructed 2 random portfolios, each made of 3 assets',
                  value: {
                    portfolios: [
                      {
                        assetsWeights: [
                          0.11429744284625785, 0.0038592674702259393, 0.8818432896835162,
                        ],
                      },
                      {
                        assetsWeights: [0.546026607601722, 0.07707923859010406, 0.376894153808174],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        assetsWeights: Schema.Array(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        )
                          .check(Schema.isMinLength(1))
                          .annotate({
                            description:
                              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                          }),
                      }),
                    ).check(Schema.isMinLength(1)),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Random Portfolio',
      tags: ['Portfolio Construction'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The number of assets',
          }),
          constraints: Schema.Struct({
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'The number of portfolios to construct' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-risk-contributions',
    describeRoute({
      description:
        'Compute the asset weights of the equal risk contributions portfolio, optionally subject to:  \n* Minimum and maximum weights constraints  \n\nReferences\n * [Richard, Jean-Charles and Roncalli, Thierry, Constrained Risk Budgeting Portfolios: Theory, Algorithms, Applications & Puzzles](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3331184)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed equal risk contributions portfolio of 2 assets',
                  value: { assetsWeights: [0.4, 0.5999975015091795] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Equal Risk Contributions Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          constraints: Schema.optionalKey(
            Schema.Struct({
              maximumAssetsWeights: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ).annotate({
                  description:
                    'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                }),
              ),
              minimumAssetsWeights: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ).annotate({
                  description:
                    'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-sharpe-ratio-contributions',
    describeRoute({
      description:
        'Compute the asset weights of the equal Sharpe Ratio contributions portfolio.\n\nReferences\n * [Andreas Steiner, Sharpe Ratio Contribution and Attribution Analysis](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1839166")\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio weights for 2 assets',
                  value: { assetsWeights: [0.6666666666666666, 0.3333333333333333] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Equal Sharpe Ratio Contributions Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-volatility-weighted',
    describeRoute({
      description:
        'Compute the asset weights of the equal volatility-weighted portfolio.\n\nReferences\n * [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed equal volatility-weighted portfolio of 2 assets',
                  value: { assetsWeights: [0.3333333333333333, 0.6666666666666666] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Equal Volatility Weighted Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-weighted',
    describeRoute({
      description:
        'Compute the asset weights of the equal-weighted portfolio.\n\nReferences\n * [Victor DeMiguel and al., Optimal Versus Naive Diversification: How Inefficient is the 1/N Portfolio Strategy?](https://academic.oup.com/rfs/article-abstract/22/5/1915/1592901?redirectedFrom=fulltext)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed equal-weighted portfolio of 2 assets',
                  value: { assetsWeights: [0.5, 0.5] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Equal Weighted Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity',
    describeRoute({
      description:
        'Compute the asset weights of the hierarchical risk parity portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Lopez de Prado, M. (2016). Building diversified portfolios that outperform out-of-sample. Journal of Portfolio Management, 42(4), 59–69](https://jpm.pm-research.com/content/42/4/59)\n * [Johann Pfitzinger & Nico Katzke, 2019. A constrained hierarchical risk parity algorithm with cluster-based capital allocation. Working Papers 14/2019, Stellenbosch University, Department of Economics](https://ideas.repec.org/p/sza/wpaper/wpapers328.html)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio of 2 assets',
                  value: { assetsWeights: [0.4, 0.09999999999998999] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Hierarchical Risk Parity Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          clusteringMethod: Schema.Literals([
            'singleLinkage',
            'averageLinkage',
            'completeLinkage',
            'wardLinkage',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('singleLinkage')))
            .annotate({ description: 'The hierarchical clustering method to use' }),
          clusteringOrdering: Schema.Literals(['r-hclust', 'optimal'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('r-hclust')))
            .annotate({
              description: 'The order to impose on the hierarchical clustering tree leaves',
            }),
          constraints: Schema.Struct({
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity/clustering-based',
    describeRoute({
      description:
        'Compute the asset weights of the hierarchical clustering-based risk parity portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Machine Learning for Asset Management: New Developments and Financial Applications, Emmanuel Jurczenko, Chapter 9, Harald Lohre,Carsten Rother,Kilian Axel Schäfer, Hierarchical Risk Parity: Accounting for Tail Dependencies in Multi-asset Multi-factor Allocations](https://onlinelibrary.wiley.com/doi/10.1002/9781119751182.ch9)\n * [Thomas Raffinot, Hierarchical Clustering-Based Asset Allocation, The Journal of Portfolio Management Multi-Asset Special Issue 2018, 44 (2) 89-99](https://jpm.pm-research.com/content/44/2/89.abstract)\n * [Raffinot, Thomas, The Hierarchical Equal Risk Contribution Portfolio](https://ssrn.com/abstract=3237540)\n * [Johann Pfitzinger & Nico Katzke, 2019. A constrained hierarchical risk parity algorithm with cluster-based capital allocation. Working Papers 14/2019, Stellenbosch University, Department of Economics](https://ideas.repec.org/p/sza/wpaper/wpapers328.html)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio of 2 assets',
                  value: { assetsWeights: [0.4, 0.09999999999998999] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Hierarchical Clustering-Based Risk Parity Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acrossClusterAllocationMethod: Schema.Literals([
            'equalWeighting',
            'inverseVolatility',
            'inverseVariance',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('equalWeighting')))
            .annotate({ description: 'The allocation method to use across clusters' }),
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          clusteringMethod: Schema.Literals([
            'singleLinkage',
            'averageLinkage',
            'completeLinkage',
            'wardLinkage',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('wardLinkage')))
            .annotate({ description: 'The hierarchical clustering method to use' }),
          clusteringOrdering: Schema.Literals(['r-hclust', 'optimal'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('r-hclust')))
            .annotate({
              description: 'The order to impose on the hierarchical clustering tree leaves',
            }),
          clusters: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
            }),
          ),
          constraints: Schema.Struct({
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          withinClusterAllocationMethod: Schema.Literals([
            'equalWeighting',
            'inverseVolatility',
            'inverseVariance',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('equalWeighting')))
            .annotate({ description: 'The allocation method to use within clusters' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/inverse-variance-weighted',
    describeRoute({
      description:
        'Compute the asset weights of the inverse variance-weighted portfolio.\n\nReferences\n * [Raul Leote de Carvalho and al., Demystifying Equity Risk-Based Strategies: A Simple Alpha Plus Beta Description](https://doi.org/10.3905/jpm.2012.38.3.056)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed inverse variance-weighted portfolio of 2 assets',
                  value: { assetsWeights: [0.3333333333333333, 0.6666666666666666] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Inverse Variance Weighted Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsVariances: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsVariances[i] is the variance of the asset i' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/inverse-volatility-weighted',
    describeRoute({
      description:
        'Compute the asset weights of the inverse volatility-weighted portfolio.\n\nReferences\n * [Raul Leote de Carvalho and al., Demystifying Equity Risk-Based Strategies: A Simple Alpha Plus Beta Description](https://doi.org/10.3905/jpm.2012.38.3.056)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed inverse volatility-weighted portfolio of 2 assets',
                  value: { assetsWeights: [0.6666666666666666, 0.3333333333333333] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Inverse Volatility Weighted Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/market-capitalization-weighted',
    describeRoute({
      description:
        'Compute the asset weights of the market capitalization-weighted portfolio.\n\nReferences\n * [Wikipedia, Capitalization-weighted Index](https://en.wikipedia.org/wiki/Capitalization-weighted_index)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed market capitalization-weighted portfolio of 2 assets',
                  value: { assetsWeights: [0.3333333333333333, 0.6666666666666666] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Market Capitalization Weighted Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsMarketCapitalizations: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-decorrelation',
    describeRoute({
      description:
        'Compute the asset weights of the maximum decorrelation portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [F. Goltz, S. Sivasubramanian, Scientific Beta Maximum Decorrelation Indices](http://www.scientificbeta.com/download/file/scientific-beta-max-decorrelation-indices)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed maximum decorrelation portfolio of 3 assets',
                  value: { assetsWeights: [0, 0.5, 0.5] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Maximum Decorrelation Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          assetsReturns: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          ),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return',
    describeRoute({
      description:
        'Compute the asset weights of the maximum return portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed maximum return portfolio of 2 assets',
                  value: { assetsWeights: [0.4, 0.6] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Maximum Return Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
          ),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return/diversified',
    describeRoute({
      description:
        'Compute the asset weights of the diversified maximum return portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed diversified maximum return portfolio of 2 assets',
                  value: { assetsWeights: [0.3999998369710335, 0.6000001630289665] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Diversified Maximum Return Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
          ),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description: 'The relative tolerance over the maximum return portfolio return',
              }),
            deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the maximum return portfolio volatility, if applicable',
              }),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return/subset-resampling-based',
    describeRoute({
      description:
        'Compute the asset weights of the subset resampling-based maximum return portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio of 3 assets',
                  value: { assetsWeights: [0, 0.3333333333333333, 0.6666666666666666] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Subset Resampling-Based Maximum Return Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              }),
          ),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
            .annotate({
              description:
                'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            }),
          subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
            .annotate({ description: 'The method to aggregate the subset portfolios' }),
          subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
            .annotate({ description: 'The method to enumerate the subset portfolios' }),
          subsetSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio',
    describeRoute({
      description:
        'Compute the asset weights of the maximum Sharpe ratio portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio weights for 2 assets',
                  value: { assetsWeights: [0.27272727272727276, 0.7272727272727273] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Maximum Sharpe Ratio Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/diversified',
    describeRoute({
      description:
        'Compute the asset weights of the diversified maximum Sharpe ratio portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio weights for 2 assets',
                  value: { assetsWeights: [0.44545623478220464, 0.5545437652177954] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Diversified Maximum Sharpe Ratio Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the maximum Sharpe ratio portfolio return',
              }),
            deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
              }),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based',
    describeRoute({
      description:
        'Compute the asset weights of the susbet resampling-based maximum Sharpe ratio portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio weights for 3 assets',
                  value: {
                    assetsWeights: [0.35454545454545444, 0.5845170454545454, 0.06093750000000007],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Subset Resampling-Based Maximum Sharpe Ratio Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
            .annotate({
              description:
                'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            }),
          subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
            .annotate({ description: 'The method to aggregate the subset portfolios' }),
          subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
            .annotate({ description: 'The method to enumerate the subset portfolios' }),
          subsetSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-ulcer-performance-index',
    describeRoute({
      description:
        'Compute the asset weights of the maximum Ulcer Performance Index portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nNotes:  \n* This endpoint will return an error if the maximum Ulcer Performance Index portfolio has a negative Ulcer Performance Index\n\nReferences\n * [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Portfolio Optimization with Drawdown Constraints, Supply Chain and Finance, p 209-228](https://doi.org/10.1142/9789812562586_0013)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Drawdown Measure in Portfolio Optimization, International Journal of Theoretical and Applied FinanceVol. 08, No. 01, pp. 13-58 (2005)](https://www.worldscientific.com/doi/10.1142/S0219024905002767)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio weights for 2 assets',
                  value: { assetsWeights: [0.3101913068855954, 0.6898086931144047] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Maximum Ulcer Performance Index Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient',
    describeRoute({
      description:
        'Compute the asset weights of a mean-variance efficient portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\n> A mean-variance efficient portfolio is a portfolio belonging to [the mean-variance efficient frontier](#post-/portfolio/analysis/mean-variance/efficient-frontier).\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed mean-variance efficient portfolio of 2 assets',
                  value: { assetsWeights: [0.5, 0.5] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mean-Variance Efficient Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
            portfolioReturn: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              }),
            ),
            portfolioVolatility: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              }),
            ),
            riskTolerance: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient/diversified',
    describeRoute({
      description:
        'Compute the asset weights of a diversified mean-variance efficient portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\n> A diversified mean-variance efficient portfolio does NOT belong to [the mean-variance efficient frontier](#post-/portfolio/analysis/mean-variance/efficient-frontier), but is close to this frontier.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed diversified mean-variance efficient portfolio of 2 assets',
                  value: { assetsWeights: [0.3375016499673578, 0.6624983500326422] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Diversified Mean-Variance Efficient Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the mean-variance efficient portfolio return',
              }),
            deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the mean-variance efficient portfolio volatility',
              }),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
            portfolioReturn: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              }),
            ),
            portfolioVolatility: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              }),
            ),
            riskTolerance: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient/subset-resampling-based',
    describeRoute({
      description:
        'Compute the asset weights of a subset resampling-based  mean-variance efficient portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio of 3 assets',
                  value: { assetsWeights: [0.24609375, 0.3125, 0.44140624999999994] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Subset Resampling-Based Mean-Variance Efficient Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
            portfolioReturn: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              }),
            ),
            portfolioVolatility: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              }),
            ),
            riskTolerance: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              }),
            ),
          }),
          subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
            .annotate({
              description:
                'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            }),
          subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
            .annotate({ description: 'The method to aggregate the subset portfolios' }),
          subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
            .annotate({ description: 'The method to enumerate the subset portfolios' }),
          subsetSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-correlation',
    describeRoute({
      description:
        'Compute the asset weights of the (heuristic) minimum correlation portfolio, which is a portfolio built using the Minimum Correlation Algorithm discovered by [David Varadi](https://cssanalytics.wordpress.com/).\n\nReferences\n * [CSSA, Minimum Correlation Algorithm Paper Release](https://cssanalytics.wordpress.com/2012/09/21/minimum-correlation-algorithm-paper-release/)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed minimum correlation portfolio portfolio of 3 assets',
                  value: {
                    assetsWeights: [0.21059806981924115, 0.3087866303991204, 0.48061529978163836],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Minimum Correlation Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
          assetsCorrelationMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
            }),
          assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-ulcer-index',
    describeRoute({
      description:
        'Compute the asset weights of the minimum Ulcer Index portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Portfolio Optimization with Drawdown Constraints, Supply Chain and Finance, p 209-228](https://doi.org/10.1142/9789812562586_0013)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Drawdown Measure in Portfolio Optimization, International Journal of Theoretical and Applied FinanceVol. 08, No. 01, pp. 13-58 (2005)](https://www.worldscientific.com/doi/10.1142/S0219024905002767)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio weights for 2 assets',
                  value: { assetsWeights: [0.24615095383708674, 0.7538490461629133] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Minimum Ulcer Index Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance',
    describeRoute({
      description:
        'Compute the asset weights of the minimum variance portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed minimum variance portfolio of 2 assets',
                  value: { assetsWeights: [0.4, 0.09999999999998999] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Minimum Variance Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          ),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance/diversified',
    describeRoute({
      description:
        'Compute the asset weights of the diversified minimum variance portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed diversified minimum variance portfolio of 2 assets',
                  value: { assetsWeights: [0.31288809725799416, 0.18711190967754268] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Diversified Minimum Variance Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          ),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the minimum variance portfolio return, if applicable',
              }),
            deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
              .annotate({
                description:
                  'The relative tolerance over the minimum variance portfolio volatility',
              }),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance/subset-resampling-based',
    describeRoute({
      description:
        'Compute the asset weights of the subset resampling-based minimum variance portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed portfolio of 2 assets',
                  value: { assetsWeights: [0.4, 0.09999999999998999] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Subset Resampling-Based Minimum Variance Portfolio',
      tags: ['Portfolio Optimization / Mean-Variance'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          assetsReturns: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
          ),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
          subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
            .annotate({
              description:
                'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            }),
          subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
            .annotate({ description: 'The method to aggregate the subset portfolios' }),
          subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
            .annotate({ description: 'The method to enumerate the subset portfolios' }),
          subsetSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
              description:
                'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/most-diversified',
    describeRoute({
      description:
        'Compute the asset weights of the most diversified portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Yves Choueifaty and Yves Coignard, Toward Maximum Diversification, The Journal of Portfolio Management Fall 2008, 35 (1) 40-51](https://doi.org/10.3905/JPM.2008.35.1.40)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed most diversified portfolio of 2 assets',
                  value: { assetsWeights: [0.33333333333333337, 0.6666666666666666] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsWeights: Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Most Diversified Portfolio',
      tags: ['Portfolio Optimization'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
          constraints: Schema.Struct({
            assetsGroups: Schema.optionalKey(
              Schema.Array(
                Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                  .check(Schema.isMinLength(2), Schema.isUnique())
                  .annotate({
                    description:
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  }),
              ).check(Schema.isMinLength(1)),
            ),
            assetsGroupsMatrix: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                }),
            ),
            maximumAssetsGroupsWeights: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              }),
            minimumAssetsWeights: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).annotate({
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/drift-weight',
    describeRoute({
      description:
        'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being never rebalanced (a.k.a. buy and hold).\n\nReferences\n* [Hillion, Pierre, The Ex-Ante Rebalancing Premium (March 11, 2016). INSEAD Working Paper No. 2016/15/FIN](https://ssrn.com/abstract=2746471)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Simulated portfolios over 2 time periods',
                  value: {
                    portfolios: [
                      { portfolioValues: [100, 105, 110] },
                      { portfolioValues: [100, 83.33333333333334, 75] },
                      { portfolioValues: [100, 102, 98] },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioValues: Schema.Array(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                        ).annotate({
                          description:
                            'portfolioValues[t] is the value of the portfolio at the time t',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Drift-weight Portfolio Rebalancing',
      tags: ['Portfolio Simulation'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/fixed-weight',
    describeRoute({
      description:
        'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being rebalanced toward fixed weights at the beginning of each time period.\n\nReferences\n* [Hillion, Pierre, The Ex-Ante Rebalancing Premium (March 11, 2016). INSEAD Working Paper No. 2016/15/FIN](https://ssrn.com/abstract=2746471)        \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Simulated portfolios over 2 time periods',
                  value: {
                    portfolios: [
                      { portfolioValues: [100, 94.16666666666667, 91.70039682539684] },
                      { portfolioValues: [100, 92.66666666666667, 86.21633986928106] },
                      { portfolioValues: [100, 103.5, 103.93487394957984] },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioValues: Schema.Array(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                        ).annotate({
                          description:
                            'portfolioValues[t] is the value of the portfolio at the time t',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fixed-weight Portfolio Rebalancing',
      tags: ['Portfolio Simulation'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          portfolios: Schema.Array(
            Schema.Struct({
              assetsWeights: Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/random-weight',
    describeRoute({
      description:
        'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being rebalanced toward random weights at the beginning of each time period.\n\nReferences\n* [R Stein, Not fooled by randomness: Using random portfolios to analyse investment funds, Investment Analysts Journal, 43:79, 1-15, DOI: 10.1080/10293523.2014.11082564](https://www.tandfonline.com/doi/abs/10.1080/10293523.2014.11082564)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Simulated portfolios over 2 time periods',
                  value: {
                    portfolios: [
                      { portfolioValues: [100, 90.8178403620342, 84.65407625993741] },
                      { portfolioValues: [100, 102.43258698946813, 101.32419718013273] },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    portfolios: Schema.Array(
                      Schema.Struct({
                        portfolioValues: Schema.Array(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                        ).annotate({
                          description:
                            'portfolioValues[t] is the value of the portfolio at the time t',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Random-weight Portfolio Rebalancing',
      tags: ['Portfolio Simulation'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'The number of portfolios to simulate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
