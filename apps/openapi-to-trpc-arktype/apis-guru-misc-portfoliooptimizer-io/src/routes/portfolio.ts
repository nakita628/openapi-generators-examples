import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const portfolioRouter = t.router({
  postPortfolioAnalysisAlpha: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioAlpha: type('number').describe(
                "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisBeta: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioBeta: type('number').describe(
                'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisConditionalValueAtRisk: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioConditionalValueAtRisk: type('number').describe(
                'The conditional value at risk of the portfolio',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisContributionsReturn: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            'assetsGroupsReturnContributions?': type('number[]')
              .and(type('unknown[] >= 1'))
              .describe(
                'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
              ),
            assetsReturnContributions: type('number[]')
              .and(type('unknown[] >= 1'))
              .describe(
                'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
              ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisContributionsRisk: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            'assetsGroupsRiskContributions?': type('number[]')
              .and(type('unknown[] >= 1'))
              .describe(
                'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
              ),
            assetsRiskContributions: type('number[]')
              .and(type('unknown[] >= 1'))
              .describe(
                'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
              ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisCorrelationSpectrum: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioCorrelationSpectrum: type(type('number >= -1 & number <= 1').array())
              .and(type('unknown[] >= 2'))
              .describe('The correlation spectrum of the portfolio'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisDiversificationRatio: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioDiversificationRatio: type('number >= 0').describe(
              'The diversification ratio of the portfolio',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisDrawdowns: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioDrawdowns: type('number >= 0[]')
              .and(type('unknown[] >= 1'))
              .describe(
                'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
              ),
            portfolioWorstDrawdowns: type(
              type(
                type({
                  drawdownBottom: 'number.integer >= 0',
                  drawdownDepth: 'number >= 0',
                  drawdownEnd: 'number.integer >= 0',
                  drawdownStart: 'number.integer >= 0',
                }),
              ).array(),
            ).and(type('unknown[] >= 1')),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisEffectiveNumberOfBets: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioEffectiveNumberOfBets: type('number >= 0').describe(
              'The effective number of bets of the portfolio',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisFactorsExposures: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioAlpha: type('number').describe(
                'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
              ),
              portfolioBetas: type('number[]')
                .and(type('unknown[] >= 1'))
                .describe(
                  'The portfolio betas, which correspond to the portfolio factor exposures',
                ),
              portfolioRSquared: type('number').describe(
                'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisMeanVarianceEfficientFrontier: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              assetsWeights: type(type('number >= 0 & number <= 1').array())
                .and(type('unknown[] >= 2'))
                .describe(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              portfolioReturn: type('number').describe('The arithmetic return of the portfolio'),
              portfolioVolatility: type('number >= 0').describe('The volatility of the portfolio'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisMeanVarianceMinimumVarianceFrontier: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              assetsWeights: type(type('number >= 0 & number <= 1').array())
                .and(type('unknown[] >= 2'))
                .describe(
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
                ),
              portfolioReturn: type('number').describe('The arithmetic return of the portfolio'),
              portfolioVolatility: type('number >= 0').describe('The volatility of the portfolio'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisReturn: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioReturn: type('number').describe('The arithmetic return of the portfolio'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisReturnsAverage: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioAverageReturn: type('number').describe(
              'The arithmetic average return of the portfolio',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatio: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioSharpeRatio: type('number').describe('The Sharpe ratio of the portfolio'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioBiasAdjusted: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioBiasAdjustedSharpeRatio: type('number').describe(
                'The bias-adjusted Sharpe ratio of the portfolio',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioConfidenceInterval: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioSharpeRatioConfidenceInterval: type('number[]')
                .and(type('unknown[] == 2'))
                .describe(
                  'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioProbabilistic: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioProbabilisticSharpeRatio: type('number').describe(
                'The probabilistic Sharpe ratio of the portfolio, in percentage',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioSharpeRatioMinimumTrackRecordLength: type('number').describe(
                'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisTrackingError: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioTrackingError: type('number >= 0').describe(
                'The tracking error of the portfolio',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisUlcerIndex: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioUlcerIndex: type('number').describe('The Ulcer Index of the portfolio'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisUlcerPerformanceIndex: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioUlcerPerformanceIndex: type('number').describe(
              'The Ulcer Performance Index of the portfolio',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisValueAtRisk: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioValueAtRisk: type('number').describe('The value at risk of the portfolio'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioAnalysisVolatility: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type(
            type({
              portfolioVolatility: type('number >= 0').describe('The volatility of the portfolio'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionInvestable: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsPositions: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsPositions[i] is the number of shares of the asset i in the portfolio'),
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionMimicking: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioConstructionRandom: t.procedure
    .input(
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
    )
    .output(
      type({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualRiskContributions: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualSharpeRatioContributions: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualVolatilityWeighted: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsVolatilities: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsVolatilities[i] is the volatility of the asset i'),
      }),
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationEqualWeighted: t.procedure
    .input(type({ assets: type('number.integer >= 2').describe('The number of assets') }))
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationHierarchicalRiskParity: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationHierarchicalRiskParityClusteringBased: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationInverseVarianceWeighted: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsVariances: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsVariances[i] is the variance of the asset i'),
      }),
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationInverseVolatilityWeighted: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsVolatilities: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsVolatilities[i] is the volatility of the asset i'),
      }),
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMarketCapitalizationWeighted: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsMarketCapitalizations: type('number >= 0[]')
          .and(type('unknown[] >= 2'))
          .describe('assetsMarketCapitalizations[i] is the market capitalization of the asset i'),
      }),
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumDecorrelation: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturn: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturnDiversified: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumReturnSubsetResamplingBased: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatio: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatioDiversified: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMaximumUlcerPerformanceIndex: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficient: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficientDiversified: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumCorrelation: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumUlcerIndex: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVariance: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVarianceDiversified: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMinimumVarianceSubsetResamplingBased: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioOptimizationMostDiversified: t.procedure
    .input(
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
    )
    .output(
      type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingDriftWeight: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioValues: type('number >= 0[]').describe(
              'portfolioValues[t] is the value of the portfolio at the time t',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingFixedWeight: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioValues: type('number >= 0[]').describe(
              'portfolioValues[t] is the value of the portfolio at the time t',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolioSimulationRebalancingRandomWeight: t.procedure
    .input(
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
    )
    .output(
      type({
        portfolios: type(
          type({
            portfolioValues: type('number >= 0[]').describe(
              'portfolioValues[t] is the value of the portfolio at the time t',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
