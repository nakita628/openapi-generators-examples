import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio/analysis/alpha',
    sValidator(
      'json',
      type(
        type({
          benchmarkReturns: type('number[]')
            .and(type('unknown[] >= 2'))
            .describe(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          portfolios: type(
            type(
              type({
                portfolioReturns: type('number[]')
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'riskFreeRate?': type('number').describe(
            'The risk free rate, assumed to be constant for any time t',
          ),
        }),
      ).or(
        type({
          benchmarkReturns: type('number[]')
            .and(type('unknown[] >= 2'))
            .describe(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          portfolios: type(
            type(
              type({
                portfolioReturns: type('number[]')
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'riskFreeReturns?': type('number[]')
            .and(type('unknown[] >= 2'))
            .describe(
              'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/beta',
    sValidator(
      'json',
      type(
        type({
          benchmarkReturns: type('number[]')
            .and(type('unknown[] >= 2'))
            .describe(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          portfolios: type(
            type(
              type({
                portfolioReturns: type('number[]')
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'riskFreeRate?': type('number').describe(
            'The risk free rate, assumed to be constant for any time t',
          ),
        }),
      ).or(
        type({
          benchmarkReturns: type('number[]')
            .and(type('unknown[] >= 2'))
            .describe(
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
            ),
          portfolios: type(
            type(
              type({
                portfolioReturns: type('number[]')
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'riskFreeReturns?': type('number[]')
            .and(type('unknown[] >= 2'))
            .describe(
              'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/conditional-value-at-risk',
    sValidator(
      'json',
      type({
        alpha: type('number > 0 & number < 1').describe('The conditional value at risk level'),
        portfolios: type(
          type(
            type({
              portfolioValues: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('portfolioValues[t] is the value of the portfolio at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/contributions/return',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 1').describe('The number of assets'),
        'assetsGroups?': type(
          type(
            type('number.integer >= 1[]')
              .and(type('unknown[] >= 2'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
              .describe(
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
              ),
          ).array(),
        ).and(type('unknown[] >= 1')),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        portfolios: type(
          type(
            type({
              assetsWeights: type(type('number >= 0 & number <= 1').array())
                .and(type('unknown[] >= 1'))
                .describe(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/contributions/risk',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 1').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'assetsGroups?': type(
          type(
            type('number.integer >= 1[]')
              .and(type('unknown[] >= 2'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
              .describe(
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
              ),
          ).array(),
        ).and(type('unknown[] >= 1')),
        portfolios: type(
          type(
            type({
              assetsWeights: type(type('number >= 0 & number <= 1').array())
                .and(type('unknown[] >= 1'))
                .describe(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/correlation-spectrum',
    sValidator(
      'json',
      type(
        type({
          assets: type('number.integer >= 2').describe('The number of assets'),
          assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          portfolios: type(
            type(
              type({
                assetsWeights: type(type('number >= 0 & number <= 1').array())
                  .and(type('unknown[] >= 1'))
                  .describe(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ).or(
        type({
          assets: type(
            type(
              type({
                assetPrices: type('number > 0[]')
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/diversification-ratio',
    sValidator(
      'json',
      type(
        type({
          assets: type('number.integer >= 2').describe('The number of assets'),
          assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          portfolios: type(
            type(
              type({
                assetsWeights: type(type('number >= 0 & number <= 1').array())
                  .and(type('unknown[] >= 1'))
                  .describe(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ).or(
        type({
          assets: type(
            type(
              type({
                assetPrices: type('number > 0[]')
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/drawdowns',
    sValidator(
      'json',
      type({
        portfolios: type(
          type(
            type({
              portfolioValues: type('number > 0[]').describe(
                'portfolioValues[t] is the value of the portfolio at the time t',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/effective-number-of-bets',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'factorsExtractionMethod?': type(
          "'principalComponentAnalysis' | 'exactMinimumLinearTorsion' | 'approximateMinimumLinearTorsion'",
        ).describe(
          'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
        ),
        portfolios: type(
          type(
            type({
              assetsWeights: type('number[]')
                .and(type('unknown[] >= 2'))
                .describe(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/factors/exposures',
    sValidator(
      'json',
      type({
        'factors?': type(
          type(
            type({
              factorReturns: type('number[]')
                .and(type('unknown[] >= 2'))
                .describe(
                  'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        portfolios: type(
          type(
            type({
              portfolioReturns: type('number[]')
                .and(type('unknown[] >= 2'))
                .describe(
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        factorReturns: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/mean-variance/efficient-frontier',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        'portfolios?': type('number.integer >= 2').describe(
          'The number of portfolios to compute on the mean-variance efficient frontier',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/mean-variance/minimum-variance-frontier',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        'portfolios?': type('number.integer >= 2').describe(
          'The number of portfolios to compute on the mean-variance minimum variance frontier',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/return',
    sValidator(
      'json',
      type(
        type({
          assets: type('number.integer >= 1').describe('The number of assets'),
          assetsReturns: type('number[]')
            .and(type('unknown[] >= 1'))
            .describe('assetsReturns[i] is the arithmetic return of asset i'),
          portfolios: type(
            type(
              type({
                assetsWeights: type(type('number >= 0 & number <= 1').array())
                  .and(type('unknown[] >= 1'))
                  .describe(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ).or(
        type({
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 2'))
                  .describe('portfolioValues[t] is the value of the portfolio at the time t'),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/returns/average',
    sValidator(
      'json',
      type({
        portfolios: type(
          type(
            type({
              portfolioValues: type('number > 0[]').describe(
                'portfolioValues[t] is the value of the portfolio at the time t',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio',
    sValidator(
      'json',
      type(
        type({
          assets: type('number.integer >= 2').describe('The number of assets'),
          assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          assetsReturns: type('number[]')
            .and(type('unknown[] >= 2'))
            .describe('assetsReturns[i] is the arithmetic return of asset i'),
          portfolios: type(
            type(
              type({
                assetsWeights: type(type('number >= 0 & number <= 1').array())
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          riskFreeRate: type('number').describe('The risk free rate'),
        }),
      ).or(
        type({
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 2'))
                  .describe('portfolioValues[t] is the value of the portfolio at the time t'),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          riskFreeRate: type('number').describe('The risk free rate'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/bias-adjusted',
    sValidator(
      'json',
      type({
        portfolios: type(
          type(
            type({
              portfolioValues: type('number > 0[]')
                .and(type('unknown[] >= 4'))
                .describe('portfolioValues[t] is the value of the portfolio at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        riskFreeRate: type('number').describe('The risk free rate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/confidence-interval',
    sValidator(
      'json',
      type({
        'confidenceIntervalType?': type("'twoSided' | 'lowerOneSided' | 'upperOneSided'").describe(
          'The type of confidence interval to build',
        ),
        'confidenceLevel?': type('number > 0 & number < 1').describe(
          'The confidence level of the confidence interval to build, in percentage',
        ),
        portfolios: type(
          type(
            type({
              portfolioValues: type('number > 0[]')
                .and(type('unknown[] >= 4'))
                .describe('portfolioValues[t] is the value of the portfolio at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        riskFreeRate: type('number').describe('The risk free rate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic',
    sValidator(
      'json',
      type(
        type({
          benchmarkSharpeRatio: type('number').describe(
            'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
          ),
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 4'))
                  .describe('portfolioValues[t] is the value of the portfolio at the time t'),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          riskFreeRate: type('number').describe('The risk free rate'),
        }),
      ).or(
        type({
          benchmarkValues: type('number > 0[]')
            .and(type('unknown[] >= 4'))
            .describe(
              'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
            ),
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 4'))
                  .describe(
                    'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          riskFreeRate: type('number').describe('The risk free rate'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    sValidator(
      'json',
      type(
        type({
          benchmarkSharpeRatio: type('number').describe(
            'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
          ),
          'confidenceLevel?': type('number > 0 & number < 1').describe(
            'The confidence level of the minimum track record length, in percentage',
          ),
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 4'))
                  .describe('portfolioValues[t] is the value of the portfolio at the time t'),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          riskFreeRate: type('number').describe('The risk free rate'),
        }),
      ).or(
        type({
          'benchmarkValues?': type('number > 0[]')
            .and(type('unknown[] >= 4'))
            .describe(
              'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
            ),
          'confidenceLevel?': type('number > 0 & number < 1').describe(
            'The confidence level of the minimum track record length, in percentage',
          ),
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 4'))
                  .describe('portfolioValues[t] is the value of the portfolio at the time t'),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
          riskFreeRate: type('number').describe('The risk free rate'),
          benchmarkSharpeRatio: 'unknown',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/tracking-error',
    sValidator(
      'json',
      type({
        benchmarkReturns: type('number[]')
          .and(type('unknown[] >= 2'))
          .describe(
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          ),
        portfolios: type(
          type(
            type({
              portfolioReturns: type('number[]')
                .and(type('unknown[] >= 2'))
                .describe(
                  'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/ulcer-index',
    sValidator(
      'json',
      type({
        portfolios: type(
          type(
            type({
              portfolioValues: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('portfolioValues[t] is the value of the portfolio at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        riskFreeRate: type('number').describe('The risk free rate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/ulcer-performance-index',
    sValidator(
      'json',
      type({
        portfolios: type(
          type(
            type({
              portfolioValues: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('portfolioValues[t] is the value of the portfolio at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        riskFreeRate: type('number').describe('The risk free rate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/value-at-risk',
    sValidator(
      'json',
      type({
        alpha: type('number > 0 & number < 1').describe('The value at risk level'),
        portfolios: type(
          type(
            type({
              portfolioValues: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('portfolioValues[t] is the value of the portfolio at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/volatility',
    sValidator(
      'json',
      type(
        type({
          assets: type('number.integer >= 2').describe('The number of assets'),
          assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
          portfolios: type(
            type(
              type({
                assetsWeights: type(type('number >= 0 & number <= 1').array())
                  .and(type('unknown[] >= 2'))
                  .describe(
                    'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                  ),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ).or(
        type({
          portfolios: type(
            type(
              type({
                portfolioValues: type('number > 0[]')
                  .and(type('unknown[] >= 2'))
                  .describe('portfolioValues[t] is the value of the portfolio at the time t'),
              }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/investable',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        'assetsGroups?': type(
          type(
            type('number.integer >= 1[]')
              .and(type('unknown[] >= 2'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
              .describe(
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
              ),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'assetsGroupsWeights?': type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 1'))
          .describe(
            'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
          ),
        'assetsMinimumNotionalValues?': type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
          ),
        'assetsMinimumPositions?': type('number > 0[]')
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
          ),
        assetsPrices: type('number > 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsPrices[i] is the price of the asset i'),
        'assetsSizeLots?': type('number > 0[]')
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
          ),
        'assetsWeights?': type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
          ),
        'maximumAssetsGroupsWeights?': type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 1'))
          .describe(
            'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
          ),
        portfolioValue: type('number > 0').describe('The monetary value of the portfolio'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/mimicking',
    sValidator(
      'json',
      type({
        assets: type(
          type(
            type({
              assetReturns: type('number[]')
                .and(type('unknown[] >= 2'))
                .describe(
                  'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 2')),
        benchmarkReturns: type('number[]')
          .and(type('unknown[] >= 2'))
          .describe(
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
          ),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/random',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 1').describe('The number of assets'),
        'constraints?': type({
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        'portfolios?': type('number.integer >= 1').describe(
          'The number of portfolios to construct',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-risk-contributions',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'constraints?': type({
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-sharpe-ratio-contributions',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        riskFreeRate: type('number').describe('The risk free rate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-volatility-weighted',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsVolatilities: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsVolatilities[i] is the volatility of the asset i'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-weighted',
    sValidator(
      'json',
      type({ assets: type('number.integer >= 2').describe('The number of assets') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'clusteringMethod?': type(
          "'singleLinkage' | 'averageLinkage' | 'completeLinkage' | 'wardLinkage'",
        ).describe('The hierarchical clustering method to use'),
        'clusteringOrdering?': type("'r-hclust' | 'optimal'").describe(
          'The order to impose on the hierarchical clustering tree leaves',
        ),
        'constraints?': type({
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity/clustering-based',
    sValidator(
      'json',
      type({
        'acrossClusterAllocationMethod?': type(
          "'equalWeighting' | 'inverseVolatility' | 'inverseVariance'",
        ).describe('The allocation method to use across clusters'),
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'clusteringMethod?': type(
          "'singleLinkage' | 'averageLinkage' | 'completeLinkage' | 'wardLinkage'",
        ).describe('The hierarchical clustering method to use'),
        'clusteringOrdering?': type("'r-hclust' | 'optimal'").describe(
          'The order to impose on the hierarchical clustering tree leaves',
        ),
        'clusters?': type('number.integer >= 1').describe(
          'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
        ),
        'constraints?': type({
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        'withinClusterAllocationMethod?': type(
          "'equalWeighting' | 'inverseVolatility' | 'inverseVariance'",
        ).describe('The allocation method to use within clusters'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/inverse-variance-weighted',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsVariances: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsVariances[i] is the variance of the asset i'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/inverse-volatility-weighted',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsVolatilities: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsVolatilities[i] is the volatility of the asset i'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/market-capitalization-weighted',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsMarketCapitalizations: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsMarketCapitalizations[i] is the market capitalization of the asset i'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-decorrelation',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        'assetsReturns?': type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        'assetsCovarianceMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return/diversified',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        'assetsCovarianceMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'deltaReturn?': type('number >= 0').describe(
            'The relative tolerance over the maximum return portfolio return',
          ),
          'deltaVolatility?': type('number >= 0').describe(
            'The relative tolerance over the maximum return portfolio volatility, if applicable',
          ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return/subset-resampling-based',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        'assetsCovarianceMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        'subsetPortfolios?': type('number.integer >= 1').describe(
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        ),
        'subsetPortfoliosAggregationMethod?': type("'average' | 'median'").describe(
          'The method to aggregate the subset portfolios',
        ),
        'subsetPortfoliosEnumerationMethod?': type("'complete' | 'randomSampling'").describe(
          'The method to enumerate the subset portfolios',
        ),
        'subsetSize?': type('number.integer >= 2').describe(
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        riskFreeRate: type('number').describe('The risk free rate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/diversified',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'deltaReturn?': type('number >= 0').describe(
            'The relative tolerance over the maximum Sharpe ratio portfolio return',
          ),
          'deltaVolatility?': type('number >= 0').describe(
            'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
          ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        riskFreeRate: type('number').describe('The risk free rate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        riskFreeRate: type('number').describe('The risk free rate'),
        'subsetPortfolios?': type('number.integer >= 1').describe(
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        ),
        'subsetPortfoliosAggregationMethod?': type("'average' | 'median'").describe(
          'The method to aggregate the subset portfolios',
        ),
        'subsetPortfoliosEnumerationMethod?': type("'complete' | 'randomSampling'").describe(
          'The method to enumerate the subset portfolios',
        ),
        'subsetSize?': type('number.integer >= 2').describe(
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-ulcer-performance-index',
    sValidator(
      'json',
      type({
        assets: type(
          type(
            type({
              assetPrices: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('assetPrices[t] is the price of the asset at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        riskFreeRate: type('number').describe('The risk free rate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        constraints: type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
          'portfolioReturn?': type('number').describe(
            'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
          ),
          'portfolioVolatility?': type('number >= 0').describe(
            'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
          ),
          'riskTolerance?': type('number >= 0').describe(
            'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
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
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        constraints: type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'deltaReturn?': type('number >= 0').describe(
            'The relative tolerance over the mean-variance efficient portfolio return',
          ),
          'deltaVolatility?': type('number >= 0').describe(
            'The relative tolerance over the mean-variance efficient portfolio volatility',
          ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
          'portfolioReturn?': type('number').describe(
            'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
          ),
          'portfolioVolatility?': type('number >= 0').describe(
            'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
          ),
          'riskTolerance?': type('number >= 0').describe(
            'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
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
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        constraints: type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
          'portfolioReturn?': type('number').describe(
            'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
          ),
          'portfolioVolatility?': type('number >= 0').describe(
            'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
          ),
          'riskTolerance?': type('number >= 0').describe(
            'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
          ),
        }),
        'subsetPortfolios?': type('number.integer >= 1').describe(
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        ),
        'subsetPortfoliosAggregationMethod?': type("'average' | 'median'").describe(
          'The method to aggregate the subset portfolios',
        ),
        'subsetPortfoliosEnumerationMethod?': type("'complete' | 'randomSampling'").describe(
          'The method to enumerate the subset portfolios',
        ),
        'subsetSize?': type('number.integer >= 2').describe(
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-correlation',
    sValidator(
      'json',
      type({
        assets: 'number.integer >= 2',
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
          ),
        assetsVolatilities: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-ulcer-index',
    sValidator(
      'json',
      type({
        assets: type(
          type(
            type({
              assetPrices: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('assetPrices[t] is the price of the asset at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'assetsReturns?': type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance/diversified',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'assetsReturns?': type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'deltaReturn?': type('number >= 0').describe(
            'The relative tolerance over the minimum variance portfolio return, if applicable',
          ),
          'deltaVolatility?': type('number >= 0').describe(
            'The relative tolerance over the minimum variance portfolio volatility',
          ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance/subset-resampling-based',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'assetsReturns?': type('number[]')
          .and(type('unknown[] >= 1'))
          .describe('assetsReturns[i] is the arithmetic return of asset i'),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
        'subsetPortfolios?': type('number.integer >= 1').describe(
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        ),
        'subsetPortfoliosAggregationMethod?': type("'average' | 'median'").describe(
          'The method to aggregate the subset portfolios',
        ),
        'subsetPortfoliosEnumerationMethod?': type("'complete' | 'randomSampling'").describe(
          'The method to enumerate the subset portfolios',
        ),
        'subsetSize?': type('number.integer >= 2').describe(
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/most-diversified',
    sValidator(
      'json',
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'constraints?': type({
          'assetsGroups?': type(
            type(
              type('number.integer >= 1[]')
                .and(type('unknown[] >= 2'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                .describe(
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'assetsGroupsMatrix?': type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 1'))
            .describe(
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            ),
          'maximumAssetsGroupsWeights?': type('number[]').describe(
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          ),
          'maximumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            ),
          'maximumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          ),
          'minimumAssetsWeights?': type('number >= 0 & number <= 1')
            .array()
            .describe(
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            ),
          'minimumPortfolioExposure?': type('number >= 0 & number <= 1').describe(
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/drift-weight',
    sValidator(
      'json',
      type({
        assets: type(
          type(
            type({
              assetPrices: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('assetPrices[t] is the price of the asset at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        portfolios: type(
          type(
            type({
              assetsWeights: type(type('number >= 0 & number <= 1').array())
                .and(type('unknown[] >= 1'))
                .describe(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/fixed-weight',
    sValidator(
      'json',
      type({
        assets: type(
          type(
            type({
              assetPrices: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('assetPrices[t] is the price of the asset at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        portfolios: type(
          type(
            type({
              assetsWeights: type(type('number >= 0 & number <= 1').array())
                .and(type('unknown[] >= 1'))
                .describe(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/random-weight',
    sValidator(
      'json',
      type({
        assets: type(
          type(
            type({
              assetPrices: type('number > 0[]')
                .and(type('unknown[] >= 2'))
                .describe('assetPrices[t] is the price of the asset at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'portfolios?': type('number.integer >= 1').describe('The number of portfolios to simulate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
