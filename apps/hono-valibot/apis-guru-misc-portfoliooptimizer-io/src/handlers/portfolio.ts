import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio/analysis/alpha',
    sValidator(
      'json',
      v.union([
        v.object({
          benchmarkReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.optional(
            v.pipe(
              v.number(),
              v.description('The risk free rate, assumed to be constant for any time t'),
            ),
          ),
        }),
        v.object({
          benchmarkReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeReturns: v.optional(
            v.pipe(
              v.pipe(v.array(v.number()), v.minLength(2)),
              v.description(
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
              ),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/beta',
    sValidator(
      'json',
      v.union([
        v.object({
          benchmarkReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.optional(
            v.pipe(
              v.number(),
              v.description('The risk free rate, assumed to be constant for any time t'),
            ),
          ),
        }),
        v.object({
          benchmarkReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeReturns: v.optional(
            v.pipe(
              v.pipe(v.array(v.number()), v.minLength(2)),
              v.description(
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
              ),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/conditional-value-at-risk',
    sValidator(
      'json',
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.gtValue(0), v.ltValue(1)),
          v.description('The conditional value at risk level'),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/contributions/return',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of assets'),
        ),
        assetsGroups: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                  v.minLength(2),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
                ),
              ),
            ),
            v.minLength(1),
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/contributions/risk',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsGroups: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                  v.minLength(2),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
                ),
              ),
            ),
            v.minLength(1),
          ),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/correlation-spectrum',
    sValidator(
      'json',
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description('The number of assets'),
          ),
          assetsCovarianceMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.object({
          assets: v.pipe(
            v.array(
              v.object({
                assetPrices: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description(
                    'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/diversification-ratio',
    sValidator(
      'json',
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description('The number of assets'),
          ),
          assetsCovarianceMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.object({
          assets: v.pipe(
            v.array(
              v.object({
                assetPrices: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description(
                    'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/drawdowns',
    sValidator(
      'json',
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.array(v.pipe(v.number(), v.gtValue(0))),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/effective-number-of-bets',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        factorsExtractionMethod: v.pipe(
          v.optional(
            v.picklist([
              'principalComponentAnalysis',
              'exactMinimumLinearTorsion',
              'approximateMinimumLinearTorsion',
            ]),
            'exactMinimumLinearTorsion',
          ),
          v.description(
            'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
          ),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(2)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/factors/exposures',
    sValidator(
      'json',
      v.pipe(
        v.looseObject({
          factors: v.optional(
            v.pipe(
              v.array(
                v.object({
                  factorReturns: v.pipe(
                    v.pipe(v.array(v.number()), v.minLength(2)),
                    v.description(
                      'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
                    ),
                  ),
                }),
              ),
              v.minLength(1),
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioReturns: v.pipe(
                  v.pipe(v.array(v.number()), v.minLength(2)),
                  v.description(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.check((input) => ['factorReturns'].every((key) => key in input)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/mean-variance/efficient-frontier',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        portfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(2)), 25),
          v.description(
            'The number of portfolios to compute on the mean-variance efficient frontier',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/mean-variance/minimum-variance-frontier',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        portfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(2)), 25),
          v.description(
            'The number of portfolios to compute on the mean-variance minimum variance frontier',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/return',
    sValidator(
      'json',
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The number of assets'),
          ),
          assetsReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.object({
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/returns/average',
    sValidator(
      'json',
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.array(v.pipe(v.number(), v.gtValue(0))),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio',
    sValidator(
      'json',
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description('The number of assets'),
          ),
          assetsCovarianceMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
          assetsReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
        v.object({
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/bias-adjusted',
    sValidator(
      'json',
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/confidence-interval',
    sValidator(
      'json',
      v.object({
        confidenceIntervalType: v.pipe(
          v.optional(v.picklist(['twoSided', 'lowerOneSided', 'upperOneSided']), 'twoSided'),
          v.description('The type of confidence interval to build'),
        ),
        confidenceLevel: v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(0), v.ltValue(1)), 0.95),
          v.description('The confidence level of the confidence interval to build, in percentage'),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic',
    sValidator(
      'json',
      v.union([
        v.object({
          benchmarkSharpeRatio: v.pipe(
            v.number(),
            v.description(
              'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
        v.object({
          benchmarkValues: v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
            v.description(
              'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                  v.description(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    sValidator(
      'json',
      v.union([
        v.object({
          benchmarkSharpeRatio: v.pipe(
            v.number(),
            v.description(
              'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
            ),
          ),
          confidenceLevel: v.pipe(
            v.optional(v.pipe(v.number(), v.gtValue(0), v.ltValue(1)), 0.95),
            v.description('The confidence level of the minimum track record length, in percentage'),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
          riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        }),
        v.pipe(
          v.looseObject({
            benchmarkValues: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                v.description(
                  'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
                ),
              ),
            ),
            confidenceLevel: v.pipe(
              v.optional(v.pipe(v.number(), v.gtValue(0), v.ltValue(1)), 0.95),
              v.description(
                'The confidence level of the minimum track record length, in percentage',
              ),
            ),
            portfolios: v.pipe(
              v.array(
                v.object({
                  portfolioValues: v.pipe(
                    v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(4)),
                    v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                  ),
                }),
              ),
              v.minLength(1),
            ),
            riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
          }),
          v.check((input) => ['benchmarkSharpeRatio'].every((key) => key in input)),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/tracking-error',
    sValidator(
      'json',
      v.object({
        benchmarkReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(2)),
          v.description(
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          ),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(2)),
                v.description(
                  'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/ulcer-index',
    sValidator(
      'json',
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/ulcer-performance-index',
    sValidator(
      'json',
      v.object({
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/value-at-risk',
    sValidator(
      'json',
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.gtValue(0), v.ltValue(1)),
          v.description('The value at risk level'),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              portfolioValues: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('portfolioValues[t] is the value of the portfolio at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/volatility',
    sValidator(
      'json',
      v.union([
        v.object({
          assets: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description('The number of assets'),
          ),
          assetsCovarianceMatrix: v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
          portfolios: v.pipe(
            v.array(
              v.object({
                assetsWeights: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
                  v.description(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
        v.object({
          portfolios: v.pipe(
            v.array(
              v.object({
                portfolioValues: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                  v.description('portfolioValues[t] is the value of the portfolio at the time t'),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/investable',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsGroups: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                  v.minLength(2),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
                ),
              ),
            ),
            v.minLength(1),
          ),
        ),
        assetsGroupsWeights: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
            v.description(
              'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
            ),
          ),
        ),
        assetsMinimumNotionalValues: v.optional(
          v.pipe(
            v.pipe(v.array(v.optional(v.pipe(v.number(), v.minValue(0)), 0)), v.minLength(2)),
            v.description(
              'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
            ),
          ),
        ),
        assetsMinimumPositions: v.optional(
          v.pipe(
            v.pipe(v.array(v.optional(v.pipe(v.number(), v.gtValue(0)), 1)), v.minLength(2)),
            v.description(
              'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
            ),
          ),
        ),
        assetsPrices: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
          v.description('assetsPrices[i] is the price of the asset i'),
        ),
        assetsSizeLots: v.optional(
          v.pipe(
            v.pipe(v.array(v.optional(v.pipe(v.number(), v.gtValue(0)), 1)), v.minLength(2)),
            v.description(
              'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
            ),
          ),
        ),
        assetsWeights: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
            v.description(
              'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
            ),
          ),
        ),
        maximumAssetsGroupsWeights: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
            v.description(
              'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
            ),
          ),
        ),
        portfolioValue: v.pipe(
          v.pipe(v.number(), v.gtValue(0)),
          v.description('The monetary value of the portfolio'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/mimicking',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(2)),
                v.description(
                  'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                ),
              ),
            }),
          ),
          v.minLength(2),
        ),
        benchmarkReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(2)),
          v.description(
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/random',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of assets'),
        ),
        constraints: v.optional(
          v.object({
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        portfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 25),
          v.description('The number of portfolios to construct'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-risk-contributions',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        constraints: v.optional(
          v.partial(
            v.object({
              maximumAssetsWeights: v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
              minimumAssetsWeights: v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-sharpe-ratio-contributions',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(2)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-volatility-weighted',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsVolatilities: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description('assetsVolatilities[i] is the volatility of the asset i'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-weighted',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        clusteringMethod: v.pipe(
          v.optional(
            v.picklist(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage']),
            'singleLinkage',
          ),
          v.description('The hierarchical clustering method to use'),
        ),
        clusteringOrdering: v.pipe(
          v.optional(v.picklist(['r-hclust', 'optimal']), 'r-hclust'),
          v.description('The order to impose on the hierarchical clustering tree leaves'),
        ),
        constraints: v.optional(
          v.object({
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity/clustering-based',
    sValidator(
      'json',
      v.object({
        acrossClusterAllocationMethod: v.pipe(
          v.optional(
            v.picklist(['equalWeighting', 'inverseVolatility', 'inverseVariance']),
            'equalWeighting',
          ),
          v.description('The allocation method to use across clusters'),
        ),
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        clusteringMethod: v.pipe(
          v.optional(
            v.picklist(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage']),
            'wardLinkage',
          ),
          v.description('The hierarchical clustering method to use'),
        ),
        clusteringOrdering: v.pipe(
          v.optional(v.picklist(['r-hclust', 'optimal']), 'r-hclust'),
          v.description('The order to impose on the hierarchical clustering tree leaves'),
        ),
        clusters: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
            ),
          ),
        ),
        constraints: v.optional(
          v.object({
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        withinClusterAllocationMethod: v.pipe(
          v.optional(
            v.picklist(['equalWeighting', 'inverseVolatility', 'inverseVariance']),
            'equalWeighting',
          ),
          v.description('The allocation method to use within clusters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/inverse-variance-weighted',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsVariances: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description('assetsVariances[i] is the variance of the asset i'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/inverse-volatility-weighted',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsVolatilities: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description('assetsVolatilities[i] is the volatility of the asset i'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/market-capitalization-weighted',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsMarketCapitalizations: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description(
            'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-decorrelation',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return/diversified',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            deltaReturn: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description('The relative tolerance over the maximum return portfolio return'),
            ),
            deltaVolatility: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the maximum return portfolio volatility, if applicable',
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return/subset-resampling-based',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
            v.description(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        subsetPortfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 128),
          v.description(
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          ),
        ),
        subsetPortfoliosAggregationMethod: v.pipe(
          v.optional(v.picklist(['average', 'median']), 'average'),
          v.description('The method to aggregate the subset portfolios'),
        ),
        subsetPortfoliosEnumerationMethod: v.pipe(
          v.optional(v.picklist(['complete', 'randomSampling']), 'randomSampling'),
          v.description('The method to enumerate the subset portfolios'),
        ),
        subsetSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/diversified',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            deltaReturn: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the maximum Sharpe ratio portfolio return',
              ),
            ),
            deltaVolatility: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
        subsetPortfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 128),
          v.description(
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          ),
        ),
        subsetPortfoliosAggregationMethod: v.pipe(
          v.optional(v.picklist(['average', 'median']), 'average'),
          v.description('The method to aggregate the subset portfolios'),
        ),
        subsetPortfoliosEnumerationMethod: v.pipe(
          v.optional(v.picklist(['complete', 'randomSampling']), 'randomSampling'),
          v.description('The method to enumerate the subset portfolios'),
        ),
        subsetSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-ulcer-performance-index',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        riskFreeRate: v.pipe(v.number(), v.description('The risk free rate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.object({
          assetsGroups: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                    v.minLength(2),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  ),
                ),
              ),
              v.minLength(1),
            ),
          ),
          assetsGroupsMatrix: v.optional(
            v.pipe(
              v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
              v.description(
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              ),
            ),
          ),
          maximumAssetsGroupsWeights: v.optional(
            v.pipe(
              v.array(v.number()),
              v.description(
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              ),
            ),
          ),
          maximumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          maximumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            ),
          ),
          minimumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          minimumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            ),
          ),
          portfolioReturn: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              ),
            ),
          ),
          portfolioVolatility: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              ),
            ),
          ),
          riskTolerance: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              ),
            ),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient/diversified',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.object({
          assetsGroups: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                    v.minLength(2),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  ),
                ),
              ),
              v.minLength(1),
            ),
          ),
          assetsGroupsMatrix: v.optional(
            v.pipe(
              v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
              v.description(
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              ),
            ),
          ),
          deltaReturn: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
            v.description(
              'The relative tolerance over the mean-variance efficient portfolio return',
            ),
          ),
          deltaVolatility: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
            v.description(
              'The relative tolerance over the mean-variance efficient portfolio volatility',
            ),
          ),
          maximumAssetsGroupsWeights: v.optional(
            v.pipe(
              v.array(v.number()),
              v.description(
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              ),
            ),
          ),
          maximumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          maximumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            ),
          ),
          minimumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          minimumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            ),
          ),
          portfolioReturn: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              ),
            ),
          ),
          portfolioVolatility: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              ),
            ),
          ),
          riskTolerance: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              ),
            ),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient/subset-resampling-based',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description('assetsReturns[i] is the arithmetic return of asset i'),
        ),
        constraints: v.object({
          assetsGroups: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                    v.minLength(2),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                  ),
                ),
              ),
              v.minLength(1),
            ),
          ),
          assetsGroupsMatrix: v.optional(
            v.pipe(
              v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
              v.description(
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              ),
            ),
          ),
          maximumAssetsGroupsWeights: v.optional(
            v.pipe(
              v.array(v.number()),
              v.description(
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              ),
            ),
          ),
          maximumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          maximumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            ),
          ),
          minimumAssetsWeights: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
              v.description(
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              ),
            ),
          ),
          minimumPortfolioExposure: v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
            v.description(
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            ),
          ),
          portfolioReturn: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
              ),
            ),
          ),
          portfolioVolatility: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
              ),
            ),
          ),
          riskTolerance: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
              ),
            ),
          ),
        }),
        subsetPortfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 128),
          v.description(
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          ),
        ),
        subsetPortfoliosAggregationMethod: v.pipe(
          v.optional(v.picklist(['average', 'median']), 'average'),
          v.description('The method to aggregate the subset portfolios'),
        ),
        subsetPortfoliosEnumerationMethod: v.pipe(
          v.optional(v.picklist(['complete', 'randomSampling']), 'randomSampling'),
          v.description('The method to enumerate the subset portfolios'),
        ),
        subsetSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-correlation',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
        assetsCorrelationMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
          ),
        ),
        assetsVolatilities: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
          v.description(
            'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-ulcer-index',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance/diversified',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            deltaReturn: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the minimum variance portfolio return, if applicable',
              ),
            ),
            deltaVolatility: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0)), 0.1),
              v.description(
                'The relative tolerance over the minimum variance portfolio volatility',
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance/subset-resampling-based',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        assetsReturns: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetsReturns[i] is the arithmetic return of asset i'),
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
        subsetPortfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 128),
          v.description(
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          ),
        ),
        subsetPortfoliosAggregationMethod: v.pipe(
          v.optional(v.picklist(['average', 'median']), 'average'),
          v.description('The method to aggregate the subset portfolios'),
        ),
        subsetPortfoliosEnumerationMethod: v.pipe(
          v.optional(v.picklist(['complete', 'randomSampling']), 'randomSampling'),
          v.description('The method to enumerate the subset portfolios'),
        ),
        subsetSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2)),
            v.description(
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/most-diversified',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2)),
          v.description('The number of assets'),
        ),
        assetsCovarianceMatrix: v.pipe(
          v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
          v.description(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        ),
        constraints: v.optional(
          v.object({
            assetsGroups: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
                      v.minLength(2),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    v.description(
                      'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                    ),
                  ),
                ),
                v.minLength(1),
              ),
            ),
            assetsGroupsMatrix: v.optional(
              v.pipe(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(1)),
                v.description(
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
                ),
              ),
            ),
            maximumAssetsGroupsWeights: v.optional(
              v.pipe(
                v.array(v.number()),
                v.description(
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
                ),
              ),
            ),
            maximumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            maximumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              ),
            ),
            minimumAssetsWeights: v.optional(
              v.pipe(
                v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                v.description(
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
                ),
              ),
            ),
            minimumPortfolioExposure: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
              v.description(
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/drift-weight',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/fixed-weight',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        portfolios: v.pipe(
          v.array(
            v.object({
              assetsWeights: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(1)),
                v.description(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/random-weight',
    sValidator(
      'json',
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetPrices: v.pipe(
                v.pipe(v.array(v.pipe(v.number(), v.gtValue(0))), v.minLength(2)),
                v.description('assetPrices[t] is the price of the asset at the time t'),
              ),
            }),
          ),
          v.minLength(1),
        ),
        portfolios: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 25),
          v.description('The number of portfolios to simulate'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
