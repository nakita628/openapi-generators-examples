import { t, type UnwrapSchema } from 'elysia'

export const PortfolioModel = {
  postPortfolioAnalysisAlphaBody: t.Union([
    t.Object({
      benchmarkReturns: t.Array(t.Number(), {
        minItems: 2,
        description:
          'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
      }),
      portfolios: t.Array(
        t.Object({
          portfolioReturns: t.Array(t.Number(), {
            minItems: 2,
            description:
              'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeRate: t.Optional(
        t.Number({ description: 'The risk free rate, assumed to be constant for any time t' }),
      ),
    }),
    t.Object({
      benchmarkReturns: t.Array(t.Number(), {
        minItems: 2,
        description:
          'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
      }),
      portfolios: t.Array(
        t.Object({
          portfolioReturns: t.Array(t.Number(), {
            minItems: 2,
            description:
              'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeReturns: t.Optional(
        t.Array(t.Number(), {
          minItems: 2,
          description:
            'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
        }),
      ),
    }),
  ]),
  postPortfolioAnalysisAlphaResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioAlpha: t.Number({
          description:
            "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisBetaBody: t.Union([
    t.Object({
      benchmarkReturns: t.Array(t.Number(), {
        minItems: 2,
        description:
          'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
      }),
      portfolios: t.Array(
        t.Object({
          portfolioReturns: t.Array(t.Number(), {
            minItems: 2,
            description:
              'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeRate: t.Optional(
        t.Number({ description: 'The risk free rate, assumed to be constant for any time t' }),
      ),
    }),
    t.Object({
      benchmarkReturns: t.Array(t.Number(), {
        minItems: 2,
        description:
          'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
      }),
      portfolios: t.Array(
        t.Object({
          portfolioReturns: t.Array(t.Number(), {
            minItems: 2,
            description:
              'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeReturns: t.Optional(
        t.Array(t.Number(), {
          minItems: 2,
          description:
            'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
        }),
      ),
    }),
  ]),
  postPortfolioAnalysisBetaResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioBeta: t.Number({
          description:
            'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisConditionalValueAtRiskBody: t.Object({
    alpha: t.Number({
      exclusiveMinimum: 0,
      exclusiveMaximum: 1,
      description: 'The conditional value at risk level',
    }),
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisConditionalValueAtRiskResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioConditionalValueAtRisk: t.Number({
          description: 'The conditional value at risk of the portfolio',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisContributionsReturnBody: t.Object({
    assets: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsGroups: t.Optional(
      t.Array(
        t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
          minItems: 2,
          uniqueItems: true,
          description:
            'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
        }),
        { minItems: 1 },
      ),
    ),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    portfolios: t.Array(
      t.Object({
        assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          minItems: 1,
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisContributionsReturnResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        assetsGroupsReturnContributions: t.Optional(
          t.Array(t.Number(), {
            minItems: 1,
            description:
              'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
          }),
        ),
        assetsReturnContributions: t.Array(t.Number(), {
          minItems: 1,
          description:
            'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
        }),
      }),
    ),
  }),
  postPortfolioAnalysisContributionsRiskBody: t.Object({
    assets: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsGroups: t.Optional(
      t.Array(
        t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
          minItems: 2,
          uniqueItems: true,
          description:
            'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
        }),
        { minItems: 1 },
      ),
    ),
    portfolios: t.Array(
      t.Object({
        assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          minItems: 1,
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisContributionsRiskResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        assetsGroupsRiskContributions: t.Optional(
          t.Array(t.Number(), {
            minItems: 1,
            description:
              'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
          }),
        ),
        assetsRiskContributions: t.Array(t.Number(), {
          minItems: 1,
          description:
            'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
        }),
      }),
    ),
  }),
  postPortfolioAnalysisCorrelationSpectrumBody: t.Union([
    t.Object({
      assets: t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
      portfolios: t.Array(
        t.Object({
          assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            minItems: 1,
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
        }),
        { minItems: 1 },
      ),
    }),
    t.Object({
      assets: t.Array(
        t.Object({
          assetPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 2,
            description:
              'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
          }),
        }),
        { minItems: 1 },
      ),
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 2,
            description:
              'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
          }),
        }),
        { minItems: 1 },
      ),
    }),
  ]),
  postPortfolioAnalysisCorrelationSpectrumResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioCorrelationSpectrum: t.Array(t.Number({ minimum: -1, maximum: 1 }), {
          minItems: 2,
          description: 'The correlation spectrum of the portfolio',
        }),
      }),
    ),
  }),
  postPortfolioAnalysisDiversificationRatioBody: t.Union([
    t.Object({
      assets: t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
      portfolios: t.Array(
        t.Object({
          assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            minItems: 1,
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
        }),
        { minItems: 1 },
      ),
    }),
    t.Object({
      assets: t.Array(
        t.Object({
          assetPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 2,
            description:
              'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
          }),
        }),
        { minItems: 1 },
      ),
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 2,
            description:
              'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
          }),
        }),
        { minItems: 1 },
      ),
    }),
  ]),
  postPortfolioAnalysisDiversificationRatioResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioDiversificationRatio: t.Number({
          minimum: 0,
          description: 'The diversification ratio of the portfolio',
        }),
      }),
    ),
  }),
  postPortfolioAnalysisDrawdownsBody: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisDrawdownsResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioDrawdowns: t.Array(t.Number({ minimum: 0 }), {
          minItems: 1,
          description: 'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
        }),
        portfolioWorstDrawdowns: t.Array(
          t.Object({
            drawdownBottom: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            drawdownDepth: t.Number({ minimum: 0 }),
            drawdownEnd: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            drawdownStart: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
  }),
  postPortfolioAnalysisEffectiveNumberOfBetsBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    factorsExtractionMethod: t.Optional(
      t.UnionEnum(
        [
          'principalComponentAnalysis',
          'exactMinimumLinearTorsion',
          'approximateMinimumLinearTorsion',
        ],
        {
          description:
            'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
          default: 'exactMinimumLinearTorsion',
        },
      ),
    ),
    portfolios: t.Array(
      t.Object({
        assetsWeights: t.Array(t.Number(), {
          minItems: 2,
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisEffectiveNumberOfBetsResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioEffectiveNumberOfBets: t.Number({
          minimum: 0,
          description: 'The effective number of bets of the portfolio',
        }),
      }),
    ),
  }),
  postPortfolioAnalysisFactorsExposuresBody: t.Object({
    factors: t.Optional(
      t.Array(
        t.Object({
          factorReturns: t.Array(t.Number(), {
            minItems: 2,
            description:
              'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
          }),
        }),
        { minItems: 1 },
      ),
    ),
    portfolios: t.Array(
      t.Object({
        portfolioReturns: t.Array(t.Number(), {
          minItems: 2,
          description:
            'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisFactorsExposuresResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioAlpha: t.Number({
          description:
            'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
        }),
        portfolioBetas: t.Array(t.Number(), {
          minItems: 1,
          description: 'The portfolio betas, which correspond to the portfolio factor exposures',
        }),
        portfolioRSquared: t.Number({
          description:
            'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisMeanVarianceEfficientFrontierBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    portfolios: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description: 'The number of portfolios to compute on the mean-variance efficient frontier',
        default: 25,
      }),
    ),
  }),
  postPortfolioAnalysisMeanVarianceEfficientFrontierResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          minItems: 2,
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
        portfolioReturn: t.Number({ description: 'The arithmetic return of the portfolio' }),
        portfolioVolatility: t.Number({
          minimum: 0,
          description: 'The volatility of the portfolio',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    portfolios: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description:
          'The number of portfolios to compute on the mean-variance minimum variance frontier',
        default: 25,
      }),
    ),
  }),
  postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          minItems: 2,
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
        portfolioReturn: t.Number({ description: 'The arithmetic return of the portfolio' }),
        portfolioVolatility: t.Number({
          minimum: 0,
          description: 'The volatility of the portfolio',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisReturnBody: t.Union([
    t.Object({
      assets: t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The number of assets',
      }),
      assetsReturns: t.Array(t.Number(), {
        minItems: 1,
        description: 'assetsReturns[i] is the arithmetic return of asset i',
      }),
      portfolios: t.Array(
        t.Object({
          assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            minItems: 1,
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
        }),
        { minItems: 1 },
      ),
    }),
    t.Object({
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 2,
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
        { minItems: 1 },
      ),
    }),
  ]),
  postPortfolioAnalysisReturnResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioReturn: t.Number({ description: 'The arithmetic return of the portfolio' }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisReturnsAverageBody: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisReturnsAverageResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioAverageReturn: t.Number({
          description: 'The arithmetic average return of the portfolio',
        }),
      }),
    ),
  }),
  postPortfolioAnalysisSharpeRatioBody: t.Union([
    t.Object({
      assets: t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
      assetsReturns: t.Array(t.Number(), {
        minItems: 2,
        description: 'assetsReturns[i] is the arithmetic return of asset i',
      }),
      portfolios: t.Array(
        t.Object({
          assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            minItems: 2,
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeRate: t.Number({ description: 'The risk free rate' }),
    }),
    t.Object({
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 2,
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeRate: t.Number({ description: 'The risk free rate' }),
    }),
  ]),
  postPortfolioAnalysisSharpeRatioResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioSharpeRatio: t.Number({ description: 'The Sharpe ratio of the portfolio' }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisSharpeRatioBiasAdjustedBody: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 4,
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
  }),
  postPortfolioAnalysisSharpeRatioBiasAdjustedResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioBiasAdjustedSharpeRatio: t.Number({
          description: 'The bias-adjusted Sharpe ratio of the portfolio',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisSharpeRatioConfidenceIntervalBody: t.Object({
    confidenceIntervalType: t.Optional(
      t.UnionEnum(['twoSided', 'lowerOneSided', 'upperOneSided'], {
        description: 'The type of confidence interval to build',
        default: 'twoSided',
      }),
    ),
    confidenceLevel: t.Optional(
      t.Number({
        exclusiveMinimum: 0,
        exclusiveMaximum: 1,
        description: 'The confidence level of the confidence interval to build, in percentage',
        default: 0.95,
      }),
    ),
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 4,
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
  }),
  postPortfolioAnalysisSharpeRatioConfidenceIntervalResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioSharpeRatioConfidenceInterval: t.Array(t.Number(), {
          minItems: 2,
          maxItems: 2,
          description:
            'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisSharpeRatioProbabilisticBody: t.Union([
    t.Object({
      benchmarkSharpeRatio: t.Number({
        description:
          'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
      }),
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 4,
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeRate: t.Number({ description: 'The risk free rate' }),
    }),
    t.Object({
      benchmarkValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
        minItems: 4,
        description:
          'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
      }),
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 4,
            description:
              'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeRate: t.Number({ description: 'The risk free rate' }),
    }),
  ]),
  postPortfolioAnalysisSharpeRatioProbabilisticResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioProbabilisticSharpeRatio: t.Number({
          description: 'The probabilistic Sharpe ratio of the portfolio, in percentage',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthBody: t.Union([
    t.Object({
      benchmarkSharpeRatio: t.Number({
        description:
          'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
      }),
      confidenceLevel: t.Optional(
        t.Number({
          exclusiveMinimum: 0,
          exclusiveMaximum: 1,
          description: 'The confidence level of the minimum track record length, in percentage',
          default: 0.95,
        }),
      ),
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 4,
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeRate: t.Number({ description: 'The risk free rate' }),
    }),
    t.Object({
      benchmarkValues: t.Optional(
        t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 4,
          description:
            'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
        }),
      ),
      confidenceLevel: t.Optional(
        t.Number({
          exclusiveMinimum: 0,
          exclusiveMaximum: 1,
          description: 'The confidence level of the minimum track record length, in percentage',
          default: 0.95,
        }),
      ),
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 4,
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
        { minItems: 1 },
      ),
      riskFreeRate: t.Number({ description: 'The risk free rate' }),
    }),
  ]),
  postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioSharpeRatioMinimumTrackRecordLength: t.Number({
          description:
            'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisTrackingErrorBody: t.Object({
    benchmarkReturns: t.Array(t.Number(), {
      minItems: 2,
      description:
        'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
    }),
    portfolios: t.Array(
      t.Object({
        portfolioReturns: t.Array(t.Number(), {
          minItems: 2,
          description:
            'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisTrackingErrorResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioTrackingError: t.Number({
          minimum: 0,
          description: 'The tracking error of the portfolio',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisUlcerIndexBody: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
  }),
  postPortfolioAnalysisUlcerIndexResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioUlcerIndex: t.Number({ description: 'The Ulcer Index of the portfolio' }),
      }),
    ),
  }),
  postPortfolioAnalysisUlcerPerformanceIndexBody: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
  }),
  postPortfolioAnalysisUlcerPerformanceIndexResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioUlcerPerformanceIndex: t.Number({
          description: 'The Ulcer Performance Index of the portfolio',
        }),
      }),
    ),
  }),
  postPortfolioAnalysisValueAtRiskBody: t.Object({
    alpha: t.Number({
      exclusiveMinimum: 0,
      exclusiveMaximum: 1,
      description: 'The value at risk level',
    }),
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisValueAtRiskResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValueAtRisk: t.Number({ description: 'The value at risk of the portfolio' }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioAnalysisVolatilityBody: t.Union([
    t.Object({
      assets: t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
      portfolios: t.Array(
        t.Object({
          assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            minItems: 2,
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
        }),
        { minItems: 1 },
      ),
    }),
    t.Object({
      portfolios: t.Array(
        t.Object({
          portfolioValues: t.Array(t.Number({ exclusiveMinimum: 0 }), {
            minItems: 2,
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
        { minItems: 1 },
      ),
    }),
  ]),
  postPortfolioAnalysisVolatilityResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioVolatility: t.Number({
          minimum: 0,
          description: 'The volatility of the portfolio',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioConstructionInvestableBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsGroups: t.Optional(
      t.Array(
        t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
          minItems: 2,
          uniqueItems: true,
          description:
            'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
        }),
        { minItems: 1 },
      ),
    ),
    assetsGroupsWeights: t.Optional(
      t.Array(t.Number({ minimum: 0, maximum: 1 }), {
        minItems: 1,
        description:
          'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
      }),
    ),
    assetsMinimumNotionalValues: t.Optional(
      t.Array(t.Number({ minimum: 0, default: 0 }), {
        minItems: 2,
        description:
          'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
      }),
    ),
    assetsMinimumPositions: t.Optional(
      t.Array(t.Number({ exclusiveMinimum: 0, default: 1 }), {
        minItems: 2,
        description:
          'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
      }),
    ),
    assetsPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
      minItems: 2,
      description: 'assetsPrices[i] is the price of the asset i',
    }),
    assetsSizeLots: t.Optional(
      t.Array(t.Number({ exclusiveMinimum: 0, default: 1 }), {
        minItems: 2,
        description:
          'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
      }),
    ),
    assetsWeights: t.Optional(
      t.Array(t.Number({ minimum: 0, maximum: 1 }), {
        minItems: 2,
        description:
          'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
      }),
    ),
    maximumAssetsGroupsWeights: t.Optional(
      t.Array(t.Number({ minimum: 0, maximum: 1 }), {
        minItems: 1,
        description:
          'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
      }),
    ),
    portfolioValue: t.Number({
      exclusiveMinimum: 0,
      description: 'The monetary value of the portfolio',
    }),
  }),
  postPortfolioConstructionInvestableResponse200: t.Object({
    assetsPositions: t.Array(t.Number({ minimum: 0 }), {
      minItems: 2,
      description: 'assetsPositions[i] is the number of shares of the asset i in the portfolio',
    }),
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioConstructionMimickingBody: t.Object({
    assets: t.Array(
      t.Object({
        assetReturns: t.Array(t.Number(), {
          minItems: 2,
          description:
            'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
        }),
      }),
      { minItems: 2 },
    ),
    benchmarkReturns: t.Array(t.Number(), {
      minItems: 2,
      description:
        'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioConstructionMimickingResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioConstructionRandomBody: t.Object({
    assets: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    constraints: t.Optional(
      t.Object({
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    portfolios: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The number of portfolios to construct',
        default: 25,
      }),
    ),
  }),
  postPortfolioConstructionRandomResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          minItems: 1,
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioOptimizationEqualRiskContributionsBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    constraints: t.Optional(
      t.Object({
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
      }),
    ),
  }),
  postPortfolioOptimizationEqualRiskContributionsResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationEqualSharpeRatioContributionsBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 2,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
  }),
  postPortfolioOptimizationEqualSharpeRatioContributionsResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationEqualVolatilityWeightedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsVolatilities: t.Array(t.Number({ minimum: 0 }), {
      minItems: 2,
      description: 'assetsVolatilities[i] is the volatility of the asset i',
    }),
  }),
  postPortfolioOptimizationEqualVolatilityWeightedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationEqualWeightedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
  }),
  postPortfolioOptimizationEqualWeightedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationHierarchicalRiskParityBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    clusteringMethod: t.Optional(
      t.UnionEnum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'], {
        description: 'The hierarchical clustering method to use',
        default: 'singleLinkage',
      }),
    ),
    clusteringOrdering: t.Optional(
      t.UnionEnum(['r-hclust', 'optimal'], {
        description: 'The order to impose on the hierarchical clustering tree leaves',
        default: 'r-hclust',
      }),
    ),
    constraints: t.Optional(
      t.Object({
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioOptimizationHierarchicalRiskParityResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationHierarchicalRiskParityClusteringBasedBody: t.Object({
    acrossClusterAllocationMethod: t.Optional(
      t.UnionEnum(['equalWeighting', 'inverseVolatility', 'inverseVariance'], {
        description: 'The allocation method to use across clusters',
        default: 'equalWeighting',
      }),
    ),
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    clusteringMethod: t.Optional(
      t.UnionEnum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'], {
        description: 'The hierarchical clustering method to use',
        default: 'wardLinkage',
      }),
    ),
    clusteringOrdering: t.Optional(
      t.UnionEnum(['r-hclust', 'optimal'], {
        description: 'The order to impose on the hierarchical clustering tree leaves',
        default: 'r-hclust',
      }),
    ),
    clusters: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
      }),
    ),
    constraints: t.Optional(
      t.Object({
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    withinClusterAllocationMethod: t.Optional(
      t.UnionEnum(['equalWeighting', 'inverseVolatility', 'inverseVariance'], {
        description: 'The allocation method to use within clusters',
        default: 'equalWeighting',
      }),
    ),
  }),
  postPortfolioOptimizationHierarchicalRiskParityClusteringBasedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationInverseVarianceWeightedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsVariances: t.Array(t.Number({ minimum: 0 }), {
      minItems: 2,
      description: 'assetsVariances[i] is the variance of the asset i',
    }),
  }),
  postPortfolioOptimizationInverseVarianceWeightedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationInverseVolatilityWeightedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsVolatilities: t.Array(t.Number({ minimum: 0 }), {
      minItems: 2,
      description: 'assetsVolatilities[i] is the volatility of the asset i',
    }),
  }),
  postPortfolioOptimizationInverseVolatilityWeightedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMarketCapitalizationWeightedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsMarketCapitalizations: t.Array(t.Number({ minimum: 0 }), {
      minItems: 2,
      description: 'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
    }),
  }),
  postPortfolioOptimizationMarketCapitalizationWeightedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMaximumDecorrelationBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
    assetsReturns: t.Optional(
      t.Array(t.Number(), {
        minItems: 1,
        description: 'assetsReturns[i] is the arithmetic return of asset i',
      }),
    ),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioOptimizationMaximumDecorrelationResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMaximumReturnBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Optional(
      t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    ),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioOptimizationMaximumReturnResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMaximumReturnDiversifiedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Optional(
      t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    ),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        deltaReturn: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The relative tolerance over the maximum return portfolio return',
            default: 0.1,
          }),
        ),
        deltaVolatility: t.Optional(
          t.Number({
            minimum: 0,
            description:
              'The relative tolerance over the maximum return portfolio volatility, if applicable',
            default: 0.1,
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioOptimizationMaximumReturnDiversifiedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMaximumReturnSubsetResamplingBasedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Optional(
      t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    ),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    subsetPortfolios: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        default: 128,
      }),
    ),
    subsetPortfoliosAggregationMethod: t.Optional(
      t.UnionEnum(['average', 'median'], {
        description: 'The method to aggregate the subset portfolios',
        default: 'average',
      }),
    ),
    subsetPortfoliosEnumerationMethod: t.Optional(
      t.UnionEnum(['complete', 'randomSampling'], {
        description: 'The method to enumerate the subset portfolios',
        default: 'randomSampling',
      }),
    ),
    subsetSize: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description:
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
      }),
    ),
  }),
  postPortfolioOptimizationMaximumReturnSubsetResamplingBasedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMaximumSharpeRatioBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
  }),
  postPortfolioOptimizationMaximumSharpeRatioResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMaximumSharpeRatioDiversifiedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        deltaReturn: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The relative tolerance over the maximum Sharpe ratio portfolio return',
            default: 0.1,
          }),
        ),
        deltaVolatility: t.Optional(
          t.Number({
            minimum: 0,
            description:
              'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
            default: 0.1,
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
  }),
  postPortfolioOptimizationMaximumSharpeRatioDiversifiedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
    subsetPortfolios: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        default: 128,
      }),
    ),
    subsetPortfoliosAggregationMethod: t.Optional(
      t.UnionEnum(['average', 'median'], {
        description: 'The method to aggregate the subset portfolios',
        default: 'average',
      }),
    ),
    subsetPortfoliosEnumerationMethod: t.Optional(
      t.UnionEnum(['complete', 'randomSampling'], {
        description: 'The method to enumerate the subset portfolios',
        default: 'randomSampling',
      }),
    ),
    subsetSize: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description:
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
      }),
    ),
  }),
  postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMaximumUlcerPerformanceIndexBody: t.Object({
    assets: t.Array(
      t.Object({
        assetPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'assetPrices[t] is the price of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    riskFreeRate: t.Number({ description: 'The risk free rate' }),
  }),
  postPortfolioOptimizationMaximumUlcerPerformanceIndexResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMeanVarianceEfficientBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Object({
      assetsGroups: t.Optional(
        t.Array(
          t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
            minItems: 2,
            uniqueItems: true,
            description:
              'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
          }),
          { minItems: 1 },
        ),
      ),
      assetsGroupsMatrix: t.Optional(
        t.Array(t.Array(t.Number(), { minItems: 2 }), {
          minItems: 1,
          description:
            'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
        }),
      ),
      maximumAssetsGroupsWeights: t.Optional(
        t.Array(t.Number(), {
          description:
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
        }),
      ),
      maximumAssetsWeights: t.Optional(
        t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          description:
            'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
        }),
      ),
      maximumPortfolioExposure: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          default: 1,
        }),
      ),
      minimumAssetsWeights: t.Optional(
        t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          description:
            'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
        }),
      ),
      minimumPortfolioExposure: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          default: 1,
        }),
      ),
      portfolioReturn: t.Optional(
        t.Number({
          description: 'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
        }),
      ),
      portfolioVolatility: t.Optional(
        t.Number({
          minimum: 0,
          description: 'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
        }),
      ),
      riskTolerance: t.Optional(
        t.Number({
          minimum: 0,
          description:
            'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
        }),
      ),
    }),
  }),
  postPortfolioOptimizationMeanVarianceEfficientResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMeanVarianceEfficientDiversifiedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Object({
      assetsGroups: t.Optional(
        t.Array(
          t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
            minItems: 2,
            uniqueItems: true,
            description:
              'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
          }),
          { minItems: 1 },
        ),
      ),
      assetsGroupsMatrix: t.Optional(
        t.Array(t.Array(t.Number(), { minItems: 2 }), {
          minItems: 1,
          description:
            'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
        }),
      ),
      deltaReturn: t.Optional(
        t.Number({
          minimum: 0,
          description: 'The relative tolerance over the mean-variance efficient portfolio return',
          default: 0.1,
        }),
      ),
      deltaVolatility: t.Optional(
        t.Number({
          minimum: 0,
          description:
            'The relative tolerance over the mean-variance efficient portfolio volatility',
          default: 0.1,
        }),
      ),
      maximumAssetsGroupsWeights: t.Optional(
        t.Array(t.Number(), {
          description:
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
        }),
      ),
      maximumAssetsWeights: t.Optional(
        t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          description:
            'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
        }),
      ),
      maximumPortfolioExposure: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          default: 1,
        }),
      ),
      minimumAssetsWeights: t.Optional(
        t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          description:
            'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
        }),
      ),
      minimumPortfolioExposure: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          default: 1,
        }),
      ),
      portfolioReturn: t.Optional(
        t.Number({
          description: 'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
        }),
      ),
      portfolioVolatility: t.Optional(
        t.Number({
          minimum: 0,
          description: 'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
        }),
      ),
      riskTolerance: t.Optional(
        t.Number({
          minimum: 0,
          description:
            'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
        }),
      ),
    }),
  }),
  postPortfolioOptimizationMeanVarianceEfficientDiversifiedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 1,
      description: 'assetsReturns[i] is the arithmetic return of asset i',
    }),
    constraints: t.Object({
      assetsGroups: t.Optional(
        t.Array(
          t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
            minItems: 2,
            uniqueItems: true,
            description:
              'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
          }),
          { minItems: 1 },
        ),
      ),
      assetsGroupsMatrix: t.Optional(
        t.Array(t.Array(t.Number(), { minItems: 2 }), {
          minItems: 1,
          description:
            'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
        }),
      ),
      maximumAssetsGroupsWeights: t.Optional(
        t.Array(t.Number(), {
          description:
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
        }),
      ),
      maximumAssetsWeights: t.Optional(
        t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          description:
            'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
        }),
      ),
      maximumPortfolioExposure: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          default: 1,
        }),
      ),
      minimumAssetsWeights: t.Optional(
        t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          description:
            'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
        }),
      ),
      minimumPortfolioExposure: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          default: 1,
        }),
      ),
      portfolioReturn: t.Optional(
        t.Number({
          description: 'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
        }),
      ),
      portfolioVolatility: t.Optional(
        t.Number({
          minimum: 0,
          description: 'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
        }),
      ),
      riskTolerance: t.Optional(
        t.Number({
          minimum: 0,
          description:
            'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
        }),
      ),
    }),
    subsetPortfolios: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        default: 128,
      }),
    ),
    subsetPortfoliosAggregationMethod: t.Optional(
      t.UnionEnum(['average', 'median'], {
        description: 'The method to aggregate the subset portfolios',
        default: 'average',
      }),
    ),
    subsetPortfoliosEnumerationMethod: t.Optional(
      t.UnionEnum(['complete', 'randomSampling'], {
        description: 'The method to enumerate the subset portfolios',
        default: 'randomSampling',
      }),
    ),
    subsetSize: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description:
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
      }),
    ),
  }),
  postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMinimumCorrelationBody: t.Object({
    assets: t.Integer({ minimum: 2, maximum: 9007199254740991 }),
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
    }),
    assetsVolatilities: t.Array(t.Number({ minimum: 0 }), {
      minItems: 2,
      description:
        'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
    }),
  }),
  postPortfolioOptimizationMinimumCorrelationResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMinimumUlcerIndexBody: t.Object({
    assets: t.Array(
      t.Object({
        assetPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'assetPrices[t] is the price of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioOptimizationMinimumUlcerIndexResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMinimumVarianceBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Optional(
      t.Array(t.Number(), {
        minItems: 1,
        description: 'assetsReturns[i] is the arithmetic return of asset i',
      }),
    ),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioOptimizationMinimumVarianceResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMinimumVarianceDiversifiedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Optional(
      t.Array(t.Number(), {
        minItems: 1,
        description: 'assetsReturns[i] is the arithmetic return of asset i',
      }),
    ),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        deltaReturn: t.Optional(
          t.Number({
            minimum: 0,
            description:
              'The relative tolerance over the minimum variance portfolio return, if applicable',
            default: 0.1,
          }),
        ),
        deltaVolatility: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The relative tolerance over the minimum variance portfolio volatility',
            default: 0.1,
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioOptimizationMinimumVarianceDiversifiedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    assetsReturns: t.Optional(
      t.Array(t.Number(), {
        minItems: 1,
        description: 'assetsReturns[i] is the arithmetic return of asset i',
      }),
    ),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            default: 1,
          }),
        ),
      }),
    ),
    subsetPortfolios: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        default: 128,
      }),
    ),
    subsetPortfoliosAggregationMethod: t.Optional(
      t.UnionEnum(['average', 'median'], {
        description: 'The method to aggregate the subset portfolios',
        default: 'average',
      }),
    ),
    subsetPortfoliosEnumerationMethod: t.Optional(
      t.UnionEnum(['complete', 'randomSampling'], {
        description: 'The method to enumerate the subset portfolios',
        default: 'randomSampling',
      }),
    ),
    subsetSize: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description:
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
      }),
    ),
  }),
  postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioOptimizationMostDiversifiedBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
    constraints: t.Optional(
      t.Object({
        assetsGroups: t.Optional(
          t.Array(
            t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
              minItems: 2,
              uniqueItems: true,
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
            { minItems: 1 },
          ),
        ),
        assetsGroupsMatrix: t.Optional(
          t.Array(t.Array(t.Number(), { minItems: 2 }), {
            minItems: 1,
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          }),
        ),
        maximumAssetsGroupsWeights: t.Optional(
          t.Array(t.Number(), {
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: t.Optional(
          t.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            default: 1,
          }),
        ),
        minimumAssetsWeights: t.Optional(
          t.Array(t.Number({ minimum: 0, maximum: 1 }), {
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: t.Optional(
          t.Number({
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
  postPortfolioOptimizationMostDiversifiedResponse200: t.Object({
    assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      minItems: 2,
      description: 'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
    }),
  }),
  postPortfolioSimulationRebalancingDriftWeightBody: t.Object({
    assets: t.Array(
      t.Object({
        assetPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'assetPrices[t] is the price of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    portfolios: t.Array(
      t.Object({
        assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          minItems: 1,
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioSimulationRebalancingDriftWeightResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ minimum: 0 }), {
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
    ),
  }),
  postPortfolioSimulationRebalancingFixedWeightBody: t.Object({
    assets: t.Array(
      t.Object({
        assetPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'assetPrices[t] is the price of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    portfolios: t.Array(
      t.Object({
        assetsWeights: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
          minItems: 1,
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postPortfolioSimulationRebalancingFixedWeightResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ minimum: 0 }), {
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
    ),
  }),
  postPortfolioSimulationRebalancingRandomWeightBody: t.Object({
    assets: t.Array(
      t.Object({
        assetPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'assetPrices[t] is the price of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
    portfolios: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The number of portfolios to simulate',
        default: 25,
      }),
    ),
  }),
  postPortfolioSimulationRebalancingRandomWeightResponse200: t.Object({
    portfolios: t.Array(
      t.Object({
        portfolioValues: t.Array(t.Number({ minimum: 0 }), {
          description: 'portfolioValues[t] is the value of the portfolio at the time t',
        }),
      }),
    ),
  }),
} as const

export type PortfolioModel = {
  [k in keyof typeof PortfolioModel]: UnwrapSchema<(typeof PortfolioModel)[k]>
}
