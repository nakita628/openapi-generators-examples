import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio/analysis/alpha',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          benchmarkReturns: Type.Array(Type.Number(), {
            minItems: 2,
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
          portfolios: Type.Array(
            Type.Object({
              portfolioReturns: Type.Array(Type.Number(), {
                minItems: 2,
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeRate: Type.Optional(
            Type.Number({
              description: 'The risk free rate, assumed to be constant for any time t',
            }),
          ),
        }),
        Type.Object({
          benchmarkReturns: Type.Array(Type.Number(), {
            minItems: 2,
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
          portfolios: Type.Array(
            Type.Object({
              portfolioReturns: Type.Array(Type.Number(), {
                minItems: 2,
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeReturns: Type.Optional(
            Type.Array(Type.Number(), {
              minItems: 2,
              description:
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/beta',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          benchmarkReturns: Type.Array(Type.Number(), {
            minItems: 2,
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
          portfolios: Type.Array(
            Type.Object({
              portfolioReturns: Type.Array(Type.Number(), {
                minItems: 2,
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeRate: Type.Optional(
            Type.Number({
              description: 'The risk free rate, assumed to be constant for any time t',
            }),
          ),
        }),
        Type.Object({
          benchmarkReturns: Type.Array(Type.Number(), {
            minItems: 2,
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
          portfolios: Type.Array(
            Type.Object({
              portfolioReturns: Type.Array(Type.Number(), {
                minItems: 2,
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeReturns: Type.Optional(
            Type.Array(Type.Number(), {
              minItems: 2,
              description:
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/conditional-value-at-risk',
    tbValidator(
      'json',
      Type.Object({
        alpha: Type.Number({
          exclusiveMinimum: 0,
          exclusiveMaximum: 1,
          description: 'The conditional value at risk level',
        }),
        portfolios: Type.Array(
          Type.Object({
            portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/contributions/return',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 1, description: 'The number of assets' }),
        assetsGroups: Type.Optional(
          Type.Array(
            Type.Array(Type.Integer({ minimum: 1 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
            }),
            { minItems: 1 },
          ),
        ),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        portfolios: Type.Array(
          Type.Object({
            assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              minItems: 1,
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/contributions/risk',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 1, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsGroups: Type.Optional(
          Type.Array(
            Type.Array(Type.Integer({ minimum: 1 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
            }),
            { minItems: 1 },
          ),
        ),
        portfolios: Type.Array(
          Type.Object({
            assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              minItems: 1,
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/correlation-spectrum',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
          portfolios: Type.Array(
            Type.Object({
              assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                minItems: 1,
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
            }),
            { minItems: 1 },
          ),
        }),
        Type.Object({
          assets: Type.Array(
            Type.Object({
              assetPrices: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 2,
                description:
                  'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
              }),
            }),
            { minItems: 1 },
          ),
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 2,
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
              }),
            }),
            { minItems: 1 },
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/diversification-ratio',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
          portfolios: Type.Array(
            Type.Object({
              assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                minItems: 1,
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
            }),
            { minItems: 1 },
          ),
        }),
        Type.Object({
          assets: Type.Array(
            Type.Object({
              assetPrices: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 2,
                description:
                  'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
              }),
            }),
            { minItems: 1 },
          ),
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 2,
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
              }),
            }),
            { minItems: 1 },
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/drawdowns',
    tbValidator(
      'json',
      Type.Object({
        portfolios: Type.Array(
          Type.Object({
            portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/effective-number-of-bets',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        factorsExtractionMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('principalComponentAnalysis'),
              Type.Literal('exactMinimumLinearTorsion'),
              Type.Literal('approximateMinimumLinearTorsion'),
            ],
            {
              description:
                'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
              default: 'exactMinimumLinearTorsion',
            },
          ),
        ),
        portfolios: Type.Array(
          Type.Object({
            assetsWeights: Type.Array(Type.Number(), {
              minItems: 2,
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/factors/exposures',
    tbValidator(
      'json',
      Type.Object({
        factors: Type.Optional(
          Type.Array(
            Type.Object({
              factorReturns: Type.Array(Type.Number(), {
                minItems: 2,
                description:
                  'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
              }),
            }),
            { minItems: 1 },
          ),
        ),
        portfolios: Type.Array(
          Type.Object({
            portfolioReturns: Type.Array(Type.Number(), {
              minItems: 2,
              description:
                'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
            }),
          }),
          { minItems: 1 },
        ),
        factorReturns: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/mean-variance/efficient-frontier',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        portfolios: Type.Optional(
          Type.Integer({
            minimum: 2,
            description:
              'The number of portfolios to compute on the mean-variance efficient frontier',
            default: 25,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/mean-variance/minimum-variance-frontier',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        portfolios: Type.Optional(
          Type.Integer({
            minimum: 2,
            description:
              'The number of portfolios to compute on the mean-variance minimum variance frontier',
            default: 25,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/return',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          assets: Type.Integer({ minimum: 1, description: 'The number of assets' }),
          assetsReturns: Type.Array(Type.Number(), {
            minItems: 1,
            description: 'assetsReturns[i] is the arithmetic return of asset i',
          }),
          portfolios: Type.Array(
            Type.Object({
              assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                minItems: 1,
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
            }),
            { minItems: 1 },
          ),
        }),
        Type.Object({
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 2,
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
            { minItems: 1 },
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/returns/average',
    tbValidator(
      'json',
      Type.Object({
        portfolios: Type.Array(
          Type.Object({
            portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
          assetsReturns: Type.Array(Type.Number(), {
            minItems: 2,
            description: 'assetsReturns[i] is the arithmetic return of asset i',
          }),
          portfolios: Type.Array(
            Type.Object({
              assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                minItems: 2,
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeRate: Type.Number({ description: 'The risk free rate' }),
        }),
        Type.Object({
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 2,
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeRate: Type.Number({ description: 'The risk free rate' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/bias-adjusted',
    tbValidator(
      'json',
      Type.Object({
        portfolios: Type.Array(
          Type.Object({
            portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 4,
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/confidence-interval',
    tbValidator(
      'json',
      Type.Object({
        confidenceIntervalType: Type.Optional(
          Type.Union(
            [
              Type.Literal('twoSided'),
              Type.Literal('lowerOneSided'),
              Type.Literal('upperOneSided'),
            ],
            { description: 'The type of confidence interval to build', default: 'twoSided' },
          ),
        ),
        confidenceLevel: Type.Optional(
          Type.Number({
            exclusiveMinimum: 0,
            exclusiveMaximum: 1,
            description: 'The confidence level of the confidence interval to build, in percentage',
            default: 0.95,
          }),
        ),
        portfolios: Type.Array(
          Type.Object({
            portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 4,
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          benchmarkSharpeRatio: Type.Number({
            description:
              'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
          }),
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 4,
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeRate: Type.Number({ description: 'The risk free rate' }),
        }),
        Type.Object({
          benchmarkValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
            minItems: 4,
            description:
              'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
          }),
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 4,
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeRate: Type.Number({ description: 'The risk free rate' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          benchmarkSharpeRatio: Type.Number({
            description:
              'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
          }),
          confidenceLevel: Type.Optional(
            Type.Number({
              exclusiveMinimum: 0,
              exclusiveMaximum: 1,
              description: 'The confidence level of the minimum track record length, in percentage',
              default: 0.95,
            }),
          ),
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 4,
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeRate: Type.Number({ description: 'The risk free rate' }),
        }),
        Type.Object({
          benchmarkValues: Type.Optional(
            Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 4,
              description:
                'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
            }),
          ),
          confidenceLevel: Type.Optional(
            Type.Number({
              exclusiveMinimum: 0,
              exclusiveMaximum: 1,
              description: 'The confidence level of the minimum track record length, in percentage',
              default: 0.95,
            }),
          ),
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 4,
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
            { minItems: 1 },
          ),
          riskFreeRate: Type.Number({ description: 'The risk free rate' }),
          benchmarkSharpeRatio: Type.Unknown(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/tracking-error',
    tbValidator(
      'json',
      Type.Object({
        benchmarkReturns: Type.Array(Type.Number(), {
          minItems: 2,
          description:
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
        }),
        portfolios: Type.Array(
          Type.Object({
            portfolioReturns: Type.Array(Type.Number(), {
              minItems: 2,
              description:
                'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/ulcer-index',
    tbValidator(
      'json',
      Type.Object({
        portfolios: Type.Array(
          Type.Object({
            portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/ulcer-performance-index',
    tbValidator(
      'json',
      Type.Object({
        portfolios: Type.Array(
          Type.Object({
            portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/value-at-risk',
    tbValidator(
      'json',
      Type.Object({
        alpha: Type.Number({
          exclusiveMinimum: 0,
          exclusiveMaximum: 1,
          description: 'The value at risk level',
        }),
        portfolios: Type.Array(
          Type.Object({
            portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/analysis/volatility',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
          portfolios: Type.Array(
            Type.Object({
              assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                minItems: 2,
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
            }),
            { minItems: 1 },
          ),
        }),
        Type.Object({
          portfolios: Type.Array(
            Type.Object({
              portfolioValues: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
                minItems: 2,
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
            }),
            { minItems: 1 },
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/investable',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsGroups: Type.Optional(
          Type.Array(
            Type.Array(Type.Integer({ minimum: 1 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsWeights: Type.Optional(
          Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
            minItems: 1,
            description:
              'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
          }),
        ),
        assetsMinimumNotionalValues: Type.Optional(
          Type.Array(Type.Optional(Type.Number({ minimum: 0, default: 0 })), {
            minItems: 2,
            description:
              'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
          }),
        ),
        assetsMinimumPositions: Type.Optional(
          Type.Array(Type.Optional(Type.Number({ exclusiveMinimum: 0, default: 1 })), {
            minItems: 2,
            description:
              'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
          }),
        ),
        assetsPrices: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'assetsPrices[i] is the price of the asset i',
        }),
        assetsSizeLots: Type.Optional(
          Type.Array(Type.Optional(Type.Number({ exclusiveMinimum: 0, default: 1 })), {
            minItems: 2,
            description:
              'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
          }),
        ),
        assetsWeights: Type.Optional(
          Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
            minItems: 2,
            description:
              'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
          }),
        ),
        maximumAssetsGroupsWeights: Type.Optional(
          Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
            minItems: 1,
            description:
              'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
          }),
        ),
        portfolioValue: Type.Number({
          exclusiveMinimum: 0,
          description: 'The monetary value of the portfolio',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/mimicking',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetReturns: Type.Array(Type.Number(), {
              minItems: 2,
              description:
                'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
            }),
          }),
          { minItems: 2 },
        ),
        benchmarkReturns: Type.Array(Type.Number(), {
          minItems: 2,
          description:
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/construction/random',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 1, description: 'The number of assets' }),
        constraints: Type.Optional(
          Type.Object({
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        portfolios: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'The number of portfolios to construct',
            default: 25,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-risk-contributions',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        constraints: Type.Optional(
          Type.Object({
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-sharpe-ratio-contributions',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 2,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-volatility-weighted',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsVolatilities: Type.Array(Type.Number({ minimum: 0 }), {
          minItems: 2,
          description: 'assetsVolatilities[i] is the volatility of the asset i',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/equal-weighted',
    tbValidator(
      'json',
      Type.Object({ assets: Type.Integer({ minimum: 2, description: 'The number of assets' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        clusteringMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('singleLinkage'),
              Type.Literal('averageLinkage'),
              Type.Literal('completeLinkage'),
              Type.Literal('wardLinkage'),
            ],
            { description: 'The hierarchical clustering method to use', default: 'singleLinkage' },
          ),
        ),
        clusteringOrdering: Type.Optional(
          Type.Union([Type.Literal('r-hclust'), Type.Literal('optimal')], {
            description: 'The order to impose on the hierarchical clustering tree leaves',
            default: 'r-hclust',
          }),
        ),
        constraints: Type.Optional(
          Type.Object({
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity/clustering-based',
    tbValidator(
      'json',
      Type.Object({
        acrossClusterAllocationMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('equalWeighting'),
              Type.Literal('inverseVolatility'),
              Type.Literal('inverseVariance'),
            ],
            {
              description: 'The allocation method to use across clusters',
              default: 'equalWeighting',
            },
          ),
        ),
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        clusteringMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('singleLinkage'),
              Type.Literal('averageLinkage'),
              Type.Literal('completeLinkage'),
              Type.Literal('wardLinkage'),
            ],
            { description: 'The hierarchical clustering method to use', default: 'wardLinkage' },
          ),
        ),
        clusteringOrdering: Type.Optional(
          Type.Union([Type.Literal('r-hclust'), Type.Literal('optimal')], {
            description: 'The order to impose on the hierarchical clustering tree leaves',
            default: 'r-hclust',
          }),
        ),
        clusters: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
          }),
        ),
        constraints: Type.Optional(
          Type.Object({
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        withinClusterAllocationMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('equalWeighting'),
              Type.Literal('inverseVolatility'),
              Type.Literal('inverseVariance'),
            ],
            {
              description: 'The allocation method to use within clusters',
              default: 'equalWeighting',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/inverse-variance-weighted',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsVariances: Type.Array(Type.Number({ minimum: 0 }), {
          minItems: 2,
          description: 'assetsVariances[i] is the variance of the asset i',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/inverse-volatility-weighted',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsVolatilities: Type.Array(Type.Number({ minimum: 0 }), {
          minItems: 2,
          description: 'assetsVolatilities[i] is the volatility of the asset i',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/market-capitalization-weighted',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsMarketCapitalizations: Type.Array(Type.Number({ minimum: 0 }), {
          minItems: 2,
          description: 'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-decorrelation',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
        assetsReturns: Type.Optional(
          Type.Array(Type.Number(), {
            minItems: 1,
            description: 'assetsReturns[i] is the arithmetic return of asset i',
          }),
        ),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Optional(
          Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        ),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return/diversified',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Optional(
          Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        ),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            deltaReturn: Type.Optional(
              Type.Number({
                minimum: 0,
                description: 'The relative tolerance over the maximum return portfolio return',
                default: 0.1,
              }),
            ),
            deltaVolatility: Type.Optional(
              Type.Number({
                minimum: 0,
                description:
                  'The relative tolerance over the maximum return portfolio volatility, if applicable',
                default: 0.1,
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-return/subset-resampling-based',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Optional(
          Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        ),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        subsetPortfolios: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            default: 128,
          }),
        ),
        subsetPortfoliosAggregationMethod: Type.Optional(
          Type.Union([Type.Literal('average'), Type.Literal('median')], {
            description: 'The method to aggregate the subset portfolios',
            default: 'average',
          }),
        ),
        subsetPortfoliosEnumerationMethod: Type.Optional(
          Type.Union([Type.Literal('complete'), Type.Literal('randomSampling')], {
            description: 'The method to enumerate the subset portfolios',
            default: 'randomSampling',
          }),
        ),
        subsetSize: Type.Optional(
          Type.Integer({
            minimum: 2,
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/diversified',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            deltaReturn: Type.Optional(
              Type.Number({
                minimum: 0,
                description:
                  'The relative tolerance over the maximum Sharpe ratio portfolio return',
                default: 0.1,
              }),
            ),
            deltaVolatility: Type.Optional(
              Type.Number({
                minimum: 0,
                description:
                  'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
                default: 0.1,
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
        subsetPortfolios: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            default: 128,
          }),
        ),
        subsetPortfoliosAggregationMethod: Type.Optional(
          Type.Union([Type.Literal('average'), Type.Literal('median')], {
            description: 'The method to aggregate the subset portfolios',
            default: 'average',
          }),
        ),
        subsetPortfoliosEnumerationMethod: Type.Optional(
          Type.Union([Type.Literal('complete'), Type.Literal('randomSampling')], {
            description: 'The method to enumerate the subset portfolios',
            default: 'randomSampling',
          }),
        ),
        subsetSize: Type.Optional(
          Type.Integer({
            minimum: 2,
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/maximum-ulcer-performance-index',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetPrices: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'assetPrices[t] is the price of the asset at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        riskFreeRate: Type.Number({ description: 'The risk free rate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Object({
          assetsGroups: Type.Optional(
            Type.Array(
              Type.Array(Type.Integer({ minimum: 1 }), {
                minItems: 2,
                uniqueItems: true,
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
              { minItems: 1 },
            ),
          ),
          assetsGroupsMatrix: Type.Optional(
            Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
              minItems: 1,
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
          ),
          maximumAssetsGroupsWeights: Type.Optional(
            Type.Array(Type.Number(), {
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            }),
          ),
          maximumAssetsWeights: Type.Optional(
            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          maximumPortfolioExposure: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              default: 1,
            }),
          ),
          minimumAssetsWeights: Type.Optional(
            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          minimumPortfolioExposure: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              default: 1,
            }),
          ),
          portfolioReturn: Type.Optional(
            Type.Number({
              description:
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
            }),
          ),
          portfolioVolatility: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
            }),
          ),
          riskTolerance: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
            }),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient/diversified',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Object({
          assetsGroups: Type.Optional(
            Type.Array(
              Type.Array(Type.Integer({ minimum: 1 }), {
                minItems: 2,
                uniqueItems: true,
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
              { minItems: 1 },
            ),
          ),
          assetsGroupsMatrix: Type.Optional(
            Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
              minItems: 1,
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
          ),
          deltaReturn: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The relative tolerance over the mean-variance efficient portfolio return',
              default: 0.1,
            }),
          ),
          deltaVolatility: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The relative tolerance over the mean-variance efficient portfolio volatility',
              default: 0.1,
            }),
          ),
          maximumAssetsGroupsWeights: Type.Optional(
            Type.Array(Type.Number(), {
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            }),
          ),
          maximumAssetsWeights: Type.Optional(
            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          maximumPortfolioExposure: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              default: 1,
            }),
          ),
          minimumAssetsWeights: Type.Optional(
            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          minimumPortfolioExposure: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              default: 1,
            }),
          ),
          portfolioReturn: Type.Optional(
            Type.Number({
              description:
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
            }),
          ),
          portfolioVolatility: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
            }),
          ),
          riskTolerance: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
            }),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient/subset-resampling-based',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 1,
          description: 'assetsReturns[i] is the arithmetic return of asset i',
        }),
        constraints: Type.Object({
          assetsGroups: Type.Optional(
            Type.Array(
              Type.Array(Type.Integer({ minimum: 1 }), {
                minItems: 2,
                uniqueItems: true,
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
              { minItems: 1 },
            ),
          ),
          assetsGroupsMatrix: Type.Optional(
            Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
              minItems: 1,
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
          ),
          maximumAssetsGroupsWeights: Type.Optional(
            Type.Array(Type.Number(), {
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            }),
          ),
          maximumAssetsWeights: Type.Optional(
            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          maximumPortfolioExposure: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
              default: 1,
            }),
          ),
          minimumAssetsWeights: Type.Optional(
            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          minimumPortfolioExposure: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
              default: 1,
            }),
          ),
          portfolioReturn: Type.Optional(
            Type.Number({
              description:
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
            }),
          ),
          portfolioVolatility: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
            }),
          ),
          riskTolerance: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
            }),
          ),
        }),
        subsetPortfolios: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            default: 128,
          }),
        ),
        subsetPortfoliosAggregationMethod: Type.Optional(
          Type.Union([Type.Literal('average'), Type.Literal('median')], {
            description: 'The method to aggregate the subset portfolios',
            default: 'average',
          }),
        ),
        subsetPortfoliosEnumerationMethod: Type.Optional(
          Type.Union([Type.Literal('complete'), Type.Literal('randomSampling')], {
            description: 'The method to enumerate the subset portfolios',
            default: 'randomSampling',
          }),
        ),
        subsetSize: Type.Optional(
          Type.Integer({
            minimum: 2,
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-correlation',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2 }),
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
        }),
        assetsVolatilities: Type.Array(Type.Number({ minimum: 0 }), {
          minItems: 2,
          description:
            'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-ulcer-index',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetPrices: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'assetPrices[t] is the price of the asset at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Optional(
          Type.Array(Type.Number(), {
            minItems: 1,
            description: 'assetsReturns[i] is the arithmetic return of asset i',
          }),
        ),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance/diversified',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Optional(
          Type.Array(Type.Number(), {
            minItems: 1,
            description: 'assetsReturns[i] is the arithmetic return of asset i',
          }),
        ),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            deltaReturn: Type.Optional(
              Type.Number({
                minimum: 0,
                description:
                  'The relative tolerance over the minimum variance portfolio return, if applicable',
                default: 0.1,
              }),
            ),
            deltaVolatility: Type.Optional(
              Type.Number({
                minimum: 0,
                description:
                  'The relative tolerance over the minimum variance portfolio volatility',
                default: 0.1,
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/minimum-variance/subset-resampling-based',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsReturns: Type.Optional(
          Type.Array(Type.Number(), {
            minItems: 1,
            description: 'assetsReturns[i] is the arithmetic return of asset i',
          }),
        ),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
        subsetPortfolios: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
            default: 128,
          }),
        ),
        subsetPortfoliosAggregationMethod: Type.Optional(
          Type.Union([Type.Literal('average'), Type.Literal('median')], {
            description: 'The method to aggregate the subset portfolios',
            default: 'average',
          }),
        ),
        subsetPortfoliosEnumerationMethod: Type.Optional(
          Type.Union([Type.Literal('complete'), Type.Literal('randomSampling')], {
            description: 'The method to enumerate the subset portfolios',
            default: 'randomSampling',
          }),
        ),
        subsetSize: Type.Optional(
          Type.Integer({
            minimum: 2,
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/optimization/most-diversified',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        constraints: Type.Optional(
          Type.Object({
            assetsGroups: Type.Optional(
              Type.Array(
                Type.Array(Type.Integer({ minimum: 1 }), {
                  minItems: 2,
                  uniqueItems: true,
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
                { minItems: 1 },
              ),
            ),
            assetsGroupsMatrix: Type.Optional(
              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                minItems: 1,
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
            ),
            maximumAssetsGroupsWeights: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
              }),
            ),
            maximumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            maximumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
                default: 1,
              }),
            ),
            minimumAssetsWeights: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                description:
                  'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
              }),
            ),
            minimumPortfolioExposure: Type.Optional(
              Type.Number({
                minimum: 0,
                maximum: 1,
                description:
                  'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
                default: 1,
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/drift-weight',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetPrices: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'assetPrices[t] is the price of the asset at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        portfolios: Type.Array(
          Type.Object({
            assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              minItems: 1,
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/fixed-weight',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetPrices: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'assetPrices[t] is the price of the asset at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        portfolios: Type.Array(
          Type.Object({
            assetsWeights: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
              minItems: 1,
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/simulation/rebalancing/random-weight',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetPrices: Type.Array(Type.Number({ exclusiveMinimum: 0 }), {
              minItems: 2,
              description: 'assetPrices[t] is the price of the asset at the time t',
            }),
          }),
          { minItems: 1 },
        ),
        portfolios: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'The number of portfolios to simulate',
            default: 25,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
