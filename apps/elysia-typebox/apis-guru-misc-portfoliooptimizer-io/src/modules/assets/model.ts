import { t, type UnwrapSchema } from 'elysia'

export const AssetsModel = {
  postAssetsAnalysisAbsorptionRatioBody: t.Object({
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
    assetsCovarianceMatrixEigenvectors: t.Optional(
      t.Object({
        eigenvectorsRetained: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            description:
              'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
          }),
        ),
      }),
    ),
  }),
  postAssetsAnalysisAbsorptionRatioResponse200: t.Object({
    assetsAbsorptionRatio: t.Number({
      description: 'The absorption ratio of the universe of assets',
    }),
  }),
  postAssetsAnalysisTurbulenceIndexBody: t.Object({
    assets: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsAverageReturns: t.Array(t.Number(), {
      minItems: 2,
      description:
        'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
    }),
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
    }),
    assetsReturns: t.Array(t.Number(), {
      minItems: 2,
      description:
        'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
    }),
  }),
  postAssetsAnalysisTurbulenceIndexResponse200: t.Object({
    assetsTurbulenceIndex: t.Number({
      description: 'the turbulence index of the universe of assets',
    }),
  }),
  postAssetsCorrelationMatrixBody: t.Union([
    t.Object({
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
    }),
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
    }),
  ]),
  postAssetsCorrelationMatrixResponse200: t.Object({
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
  }),
  postAssetsCorrelationMatrixBoundsBody: t.Object({
    assets: t.Integer({ minimum: 2, maximum: 9007199254740991 }),
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
    assetsGroup: t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), {
      minItems: 2,
      uniqueItems: true,
      description: 'assetsGroup[k] is the indexes of the assets belonging to the assets group',
    }),
  }),
  postAssetsCorrelationMatrixBoundsResponse200: t.Object({
    assetsCorrelationMatrixLowerBounds: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrixLowerBounds[i][j] is the lower bound of the correlation between the asset i and the asset j',
    }),
    assetsCorrelationMatrixUpperBounds: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrixUpperBounds[i][j] is the upper bound of the correlation between the asset i and the asset j',
    }),
  }),
  postAssetsCorrelationMatrixDenoisedBody: t.Object({
    assets: t.Integer({ minimum: 2, maximum: 9007199254740991 }),
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
    assetsCorrelationMatrixAspectRatio: t.Number({
      exclusiveMinimum: 0,
      description:
        'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
    }),
    denoisingMethod: t.Optional(
      t.Literal('eigenvaluesClipping', {
        description: 'The method used to denoise the asset correlation matrix',
        default: 'eigenvaluesClipping',
      }),
    ),
  }),
  postAssetsCorrelationMatrixDenoisedResponse200: t.Object({
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
    }),
  }),
  postAssetsCorrelationMatrixDistanceBody: t.Object({
    assets: t.Integer({ minimum: 2, maximum: 9007199254740991 }),
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
    distanceMetric: t.Optional(
      t.UnionEnum(['euclidean', 'correlationMatrix', 'bures'], {
        description:
          'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
        default: 'euclidean',
      }),
    ),
    referenceCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
    }),
  }),
  postAssetsCorrelationMatrixDistanceResponse200: t.Object({
    assetsCorrelationMatrixDistance: t.Number({
      minimum: 0,
      description: 'The computed distance between the two correlation matrices',
    }),
  }),
  postAssetsCorrelationMatrixEffectiveRankBody: t.Object({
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
  }),
  postAssetsCorrelationMatrixEffectiveRankResponse200: t.Object({
    assetsCorrelationMatrixEffectiveRank: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description: 'The effective rank of the asset correlation matrix',
    }),
  }),
  postAssetsCorrelationMatrixInformativenessBody: t.Object({
    assets: t.Integer({ minimum: 2, maximum: 9007199254740991 }),
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
    distanceMetric: t.Optional(
      t.UnionEnum(['euclidean', 'correlationMatrix', 'bures'], {
        description:
          'The distance metric to use to compute the informativeness of the asset correlation matrix',
        default: 'euclidean',
      }),
    ),
  }),
  postAssetsCorrelationMatrixInformativenessResponse200: t.Object({
    assetsCorrelationMatrixInformativeness: t.Number({
      minimum: 0,
      description: 'The informativeness of the asset correlation matrix',
    }),
  }),
  postAssetsCorrelationMatrixNearestBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
    assetsApproximateCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
    }),
    assetsFixedCorrelations: t.Optional(
      t.Array(t.Array(t.Integer({ maximum: 9007199254740991 }), { minItems: 2, maxItems: 2 }), {
        description:
          'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
      }),
    ),
  }),
  postAssetsCorrelationMatrixNearestResponse200: t.Object({
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
  }),
  postAssetsCorrelationMatrixRandomBody: t.Object({
    assets: t.Integer({
      minimum: 2,
      maximum: 9007199254740991,
      description: 'The number of assets',
    }),
  }),
  postAssetsCorrelationMatrixRandomResponse200: t.Object({
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
  }),
  postAssetsCorrelationMatrixShrinkageBody: t.Union([
    t.Object({
      assets: t.Integer({ minimum: 2, maximum: 9007199254740991 }),
      assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
      shrinkageFactor: t.Number({ minimum: 0, maximum: 1, description: 'The shrinkage factor' }),
      targetEquicorrelationMatrix: t.UnionEnum(
        [
          'minimumEquicorrelationMatrix',
          'zeroEquicorrelationMatrix',
          'maximumEquicorrelationMatrix',
        ],
        { description: 'The shrinkage target correlation matrix', default: undefined },
      ),
    }),
    t.Object({
      assets: t.Integer({ minimum: 2, maximum: 9007199254740991 }),
      assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
      shrinkageFactor: t.Number({ minimum: 0, maximum: 1 }),
      targetCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
        minItems: 2,
        description:
          'targetCorrelationMatrix[i][j] is the target correlation between the asset i and the asset j',
      }),
    }),
  ]),
  postAssetsCorrelationMatrixShrinkageResponse200: t.Object({
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
  }),
  postAssetsCorrelationMatrixTheoryImpliedBody: t.Object({
    assets: t.Array(
      t.Object({
        assetHierarchicalClassification: t.Array(
          t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]),
          {
            minItems: 1,
            maxItems: 4,
            description:
              'assetHierarchicalClassification[i] is the i+1-th level of the hierarchical classification of the asset, from the most generic classification to the most specific classification; all the assetHierarchicalClassification arrays must have the same length',
          },
        ),
      }),
      { minItems: 2 },
    ),
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
    clusteringMethod: t.Optional(
      t.UnionEnum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'], {
        description: 'The hierarchical clustering method to use',
        default: 'averageLinkage',
      }),
    ),
  }),
  postAssetsCorrelationMatrixTheoryImpliedResponse200: t.Object({
    assetsCorrelationMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
    }),
  }),
  postAssetsCorrelationMatrixValidationBody: t.Object({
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
  }),
  postAssetsCorrelationMatrixValidationResponse200: t.Object({
    message: t.UnionEnum(
      [
        'valid correlation matrix',
        'invalid correlation matrix - non symmetric matrix',
        'invalid correlation matrix - non positive diagonal elements',
        'invalid correlation matrix - non positive semi-definite matrix',
      ],
      {
        description: 'Indicates whether the matrix is a valid correlation matrix',
        default: undefined,
      },
    ),
  }),
  postAssetsCovarianceMatrixBody: t.Union([
    t.Object({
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
    }),
    t.Object({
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
      assetsVariances: t.Array(t.Number({ minimum: 0 }), {
        minItems: 2,
        description: 'assetsVariances[i] is the variance of the asset i',
      }),
    }),
    t.Object({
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
      assetsVolatilities: t.Array(t.Number({ minimum: 0 }), {
        minItems: 2,
        description: 'assetsVolatilities[i] is the volatility of the asset i',
      }),
    }),
  ]),
  postAssetsCovarianceMatrixResponse200: t.Object({
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
    }),
  }),
  postAssetsCovarianceMatrixEffectiveRankBody: t.Object({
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
  }),
  postAssetsCovarianceMatrixEffectiveRankResponse200: t.Object({
    assetsCovarianceMatrixEffectiveRank: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description: 'The effective rank of the asset covariance matrix',
    }),
  }),
  postAssetsCovarianceMatrixExponentiallyWeightedBody: t.Object({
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
    decayFactor: t.Optional(
      t.Number({
        exclusiveMinimum: 0,
        exclusiveMaximum: 1,
        description: 'The exponential decay factor',
        default: 0.94,
      }),
    ),
  }),
  postAssetsCovarianceMatrixExponentiallyWeightedResponse200: t.Object({
    assetsCovarianceMatrix: t.Array(t.Array(t.Number(), { minItems: 2 }), {
      minItems: 2,
      description:
        'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
    }),
  }),
  postAssetsCovarianceMatrixValidationBody: t.Object({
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
  }),
  postAssetsCovarianceMatrixValidationResponse200: t.Object({
    message: t.UnionEnum(
      [
        'valid covariance matrix',
        'invalid covariance matrix - non symmetric matrix',
        'invalid covariance matrix - non positive diagonal elements',
        'invalid covariance matrix - non positive semi-definite matrix',
      ],
      {
        description: 'Indicates whether the matrix is a valid covariance matrix',
        default: undefined,
      },
    ),
  }),
  postAssetsKurtosisBody: t.Object({
    assets: t.Array(
      t.Object({
        assetReturns: t.Array(t.Number(), {
          minItems: 4,
          description: 'assetReturns[t] is the return of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postAssetsKurtosisResponse200: t.Object({
    assets: t.Array(
      t.Object({ assetKurtosis: t.Number({ description: 'The kurtosis of the asset' }) }),
    ),
  }),
  postAssetsPricesAdjustedBody: t.Object({
    assets: t.Array(
      t.Object({
        assetDividends: t.Optional(
          t.Array(
            t.Object({
              amount: t.Number({
                exclusiveMinimum: 0,
                description: 'The dividend amount distributed by the asset at the date t',
              }),
              date: t.String({
                description:
                  'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
              }),
            }),
            {
              description:
                'assetDividends[t] contains dividend information for the asset at the date t',
            },
          ),
        ),
        assetPrices: t.Array(
          t.Object({
            close: t.Number({
              exclusiveMinimum: 0,
              description: 'The unadjusted close price of the asset at the date t',
            }),
            date: t.String({
              description: 'The date corresponding to the date t in format YYYY-MM-DD',
            }),
          }),
          {
            minItems: 1,
            description: 'assetPrices[t] contains price information for the asset at the date t',
          },
        ),
        assetSplits: t.Optional(
          t.Array(
            t.Object({
              date: t.String({
                description:
                  'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
              }),
              factor: t.Number({
                exclusiveMinimum: 0,
                description: 'The split factor of the asset at the date t',
              }),
            }),
            {
              description: 'assetSplits[t] contains split information for the asset at the date t',
            },
          ),
        ),
      }),
      { minItems: 1 },
    ),
  }),
  postAssetsPricesAdjustedResponse200: t.Object({
    assets: t.Array(
      t.Object({
        assetAdjustedPrices: t.Array(
          t.Object({
            date: t.String({
              description: 'The date corresponding to the date t in format YYYY-MM-DD',
            }),
            dividendAdjustedClose: t.Optional(
              t.Number({
                exclusiveMinimum: 0,
                description:
                  'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
              }),
            ),
            fullyAdjustedClose: t.Number({
              exclusiveMinimum: 0,
              description:
                'The dividend(s) and split(s) adjusted close price of the asset at the date t',
            }),
            splitAdjustedClose: t.Optional(
              t.Number({
                exclusiveMinimum: 0,
                description:
                  'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
              }),
            ),
          }),
          {
            minItems: 1,
            description:
              'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
          },
        ),
      }),
    ),
  }),
  postAssetsPricesAdjustedForwardBody: t.Object({
    assets: t.Array(
      t.Object({
        assetDividends: t.Optional(
          t.Array(
            t.Object({
              amount: t.Number({
                exclusiveMinimum: 0,
                description: 'The dividend amount distributed by the asset at the date t',
              }),
              date: t.String({
                description:
                  'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
              }),
            }),
            {
              description:
                'assetDividends[t] contains dividend information for the asset at the date t',
            },
          ),
        ),
        assetPrices: t.Array(
          t.Object({
            close: t.Number({
              exclusiveMinimum: 0,
              description: 'The unadjusted close price of the asset at the date t',
            }),
            date: t.String({
              description: 'The date corresponding to the date t in format YYYY-MM-DD',
            }),
          }),
          {
            minItems: 1,
            description: 'assetPrices[t] contains price information for the asset at the date t',
          },
        ),
        assetSplits: t.Optional(
          t.Array(
            t.Object({
              date: t.String({
                description:
                  'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
              }),
              factor: t.Number({
                exclusiveMinimum: 0,
                description: 'The split factor of the asset at the date t',
              }),
            }),
            {
              description: 'assetSplits[t] contains split information for the asset at the date t',
            },
          ),
        ),
      }),
      { minItems: 1 },
    ),
  }),
  postAssetsPricesAdjustedForwardResponse200: t.Object({
    assets: t.Array(
      t.Object({
        assetAdjustedPrices: t.Array(
          t.Object({
            date: t.String({
              description: 'The date corresponding to the date t in format YYYY-MM-DD',
            }),
            dividendAdjustedClose: t.Optional(
              t.Number({
                exclusiveMinimum: 0,
                description:
                  'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
              }),
            ),
            fullyAdjustedClose: t.Number({
              exclusiveMinimum: 0,
              description:
                'The dividend(s) and split(s) adjusted close price of the asset at the date t',
            }),
            splitAdjustedClose: t.Optional(
              t.Number({
                exclusiveMinimum: 0,
                description:
                  'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
              }),
            ),
          }),
          {
            minItems: 1,
            description:
              'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
          },
        ),
      }),
    ),
  }),
  postAssetsReturnsBody: t.Object({
    assets: t.Array(
      t.Object({
        assetPrices: t.Array(t.Number({ exclusiveMinimum: 0 }), {
          minItems: 2,
          description: 'assetPrices[t] is the price of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postAssetsReturnsResponse200: t.Object({
    assets: t.Array(
      t.Object({
        assetReturns: t.Array(t.Number(), {
          description:
            'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
        }),
      }),
    ),
  }),
  postAssetsReturnsAverageBody: t.Object({
    assets: t.Array(
      t.Object({
        assetReturns: t.Array(t.Number(), {
          minItems: 1,
          description: 'assetReturns[t] is the return of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postAssetsReturnsAverageResponse200: t.Object({
    assets: t.Array(
      t.Object({
        assetAverageReturn: t.Number({ description: 'The arithmetic average return of the asset' }),
      }),
    ),
  }),
  postAssetsReturnsSimulationBootstrapBody: t.Object({
    assets: t.Array(
      t.Object({
        assetReturns: t.Array(t.Number(), {
          minItems: 2,
          description:
            'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
        }),
      }),
      { minItems: 2 },
    ),
    bootstrapAverageBlockLength: t.Optional(
      t.Number({
        minimum: 1,
        description:
          "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
      }),
    ),
    bootstrapBlockLength: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 9007199254740991,
        description:
          "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
      }),
    ),
    bootstrapMethod: t.Optional(
      t.UnionEnum(['iid', 'circularBlock', 'stationaryBlock'], {
        description: 'The bootstrap method to use',
        default: 'stationaryBlock',
      }),
    ),
    simulations: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The number of simulations to perform',
        default: 25,
      }),
    ),
    simulationsLength: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
      }),
    ),
  }),
  postAssetsReturnsSimulationBootstrapResponse200: t.Object({
    simulations: t.Array(
      t.Object({
        assets: t.Array(
          t.Object({
            assetReturns: t.Array(t.Number(), {
              description:
                'assetReturns[t] is the simulated return of the i-th asset for the t-th time period, in percentage',
            }),
          }),
          { description: 'assets[i] is the data for the i-th asset' },
        ),
      }),
    ),
  }),
  postAssetsSkewnessBody: t.Object({
    assets: t.Array(
      t.Object({
        assetReturns: t.Array(t.Number(), {
          minItems: 3,
          description: 'assetReturns[t] is the return of the asset at the time t',
        }),
      }),
      { minItems: 1 },
    ),
  }),
  postAssetsSkewnessResponse200: t.Object({
    assets: t.Array(
      t.Object({ assetSkewness: t.Number({ description: 'The skewness of the asset' }) }),
    ),
  }),
  postAssetsVarianceBody: t.Union([
    t.Object({
      assets: t.Array(
        t.Object({
          assetReturns: t.Array(t.Number(), {
            minItems: 2,
            description: 'assetReturns[t] is the return of the asset at the time t',
          }),
        }),
        { minItems: 1 },
      ),
    }),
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
    }),
    t.Object({
      assets: t.Array(
        t.Object({
          assetVolatility: t.Number({ minimum: 0, description: 'The asset volatility' }),
        }),
        { minItems: 1 },
      ),
    }),
  ]),
  postAssetsVarianceResponse200: t.Object({
    assets: t.Array(
      t.Object({
        assetVariance: t.Number({ minimum: 0, description: 'The variance of the asset' }),
      }),
    ),
  }),
  postAssetsVolatilityBody: t.Union([
    t.Object({
      assets: t.Array(
        t.Object({
          assetReturns: t.Array(t.Number(), {
            minItems: 2,
            description: 'assetReturns[t] is the return of the asset at the time t',
          }),
        }),
        { minItems: 1 },
      ),
    }),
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
    }),
    t.Object({
      assets: t.Array(
        t.Object({ assetVariance: t.Number({ minimum: 0, description: 'The asset variance' }) }),
        { minItems: 1 },
      ),
    }),
  ]),
  postAssetsVolatilityResponse200: t.Object({
    assets: t.Array(
      t.Object({
        assetVolatility: t.Number({ minimum: 0, description: 'The volatility of the asset' }),
      }),
    ),
  }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
