import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio/analysis/alpha',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
