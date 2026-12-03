import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const assetsHandler = new Hono()
  .post(
    '/assets/analysis/absorption-ratio',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 1, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
        assetsCovarianceMatrixEigenvectors: Type.Optional(
          Type.Object({
            eigenvectorsRetained: Type.Optional(
              Type.Integer({
                minimum: 1,
                description:
                  'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/analysis/turbulence-index',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 1, description: 'The number of assets' }),
        assetsAverageReturns: Type.Array(Type.Number(), {
          minItems: 2,
          description:
            'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
        }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
        }),
        assetsReturns: Type.Array(Type.Number(), {
          minItems: 2,
          description:
            'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix',
    tbValidator(
      'json',
      Type.Union([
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
        }),
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/bounds',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2 }),
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
        assetsGroup: Type.Array(Type.Integer({ minimum: 1 }), {
          minItems: 2,
          uniqueItems: true,
          description: 'assetsGroup[k] is the indexes of the assets belonging to the assets group',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/denoised',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2 }),
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
        assetsCorrelationMatrixAspectRatio: Type.Number({
          exclusiveMinimum: 0,
          description:
            'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
        }),
        denoisingMethod: Type.Optional(
          Type.Literal('eigenvaluesClipping', {
            description: 'The method used to denoise the asset correlation matrix',
            default: 'eigenvaluesClipping',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/distance',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2 }),
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
        distanceMetric: Type.Optional(
          Type.Union(
            [Type.Literal('euclidean'), Type.Literal('correlationMatrix'), Type.Literal('bures')],
            {
              description:
                'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
              default: 'euclidean',
            },
          ),
        ),
        referenceCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/effective-rank',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/informativeness',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2 }),
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
        distanceMetric: Type.Optional(
          Type.Union(
            [Type.Literal('euclidean'), Type.Literal('correlationMatrix'), Type.Literal('bures')],
            {
              description:
                'The distance metric to use to compute the informativeness of the asset correlation matrix',
              default: 'euclidean',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/nearest',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsApproximateCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
        }),
        assetsFixedCorrelations: Type.Optional(
          Type.Array(Type.Array(Type.Integer(), { minItems: 2, maxItems: 2 }), {
            description:
              'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/random',
    tbValidator(
      'json',
      Type.Object({ assets: Type.Integer({ minimum: 2, description: 'The number of assets' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/shrinkage',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          assets: Type.Integer({ minimum: 2 }),
          assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
          shrinkageFactor: Type.Number({
            minimum: 0,
            maximum: 1,
            description: 'The shrinkage factor',
          }),
          targetEquicorrelationMatrix: Type.Union(
            [
              Type.Literal('minimumEquicorrelationMatrix'),
              Type.Literal('zeroEquicorrelationMatrix'),
              Type.Literal('maximumEquicorrelationMatrix'),
            ],
            { description: 'The shrinkage target correlation matrix' },
          ),
        }),
        Type.Object({
          assets: Type.Integer({ minimum: 2 }),
          assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
          shrinkageFactor: Type.Number({ minimum: 0, maximum: 1 }),
          targetCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'targetCorrelationMatrix[i][j] is the target correlation between the asset i and the asset j',
          }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/theory-implied',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetHierarchicalClassification: Type.Array(
              Type.Union([Type.String(), Type.Integer()]),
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
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
        clusteringMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('singleLinkage'),
              Type.Literal('averageLinkage'),
              Type.Literal('completeLinkage'),
              Type.Literal('wardLinkage'),
            ],
            { description: 'The hierarchical clustering method to use', default: 'averageLinkage' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/validation',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix',
    tbValidator(
      'json',
      Type.Union([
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
        }),
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
          assetsVariances: Type.Array(Type.Number({ minimum: 0 }), {
            minItems: 2,
            description: 'assetsVariances[i] is the variance of the asset i',
          }),
        }),
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCorrelationMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
          assetsVolatilities: Type.Array(Type.Number({ minimum: 0 }), {
            minItems: 2,
            description: 'assetsVolatilities[i] is the volatility of the asset i',
          }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/effective-rank',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/exponentially-weighted',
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
        decayFactor: Type.Optional(
          Type.Number({
            exclusiveMinimum: 0,
            exclusiveMaximum: 1,
            description: 'The exponential decay factor',
            default: 0.94,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/validation',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
        assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
          minItems: 2,
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/kurtosis',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetReturns: Type.Array(Type.Number(), {
              minItems: 4,
              description: 'assetReturns[t] is the return of the asset at the time t',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/prices/adjusted',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetDividends: Type.Optional(
              Type.Array(
                Type.Object({
                  amount: Type.Number({
                    exclusiveMinimum: 0,
                    description: 'The dividend amount distributed by the asset at the date t',
                  }),
                  date: Type.String({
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
            assetPrices: Type.Array(
              Type.Object({
                close: Type.Number({
                  exclusiveMinimum: 0,
                  description: 'The unadjusted close price of the asset at the date t',
                }),
                date: Type.String({
                  description: 'The date corresponding to the date t in format YYYY-MM-DD',
                }),
              }),
              {
                minItems: 1,
                description:
                  'assetPrices[t] contains price information for the asset at the date t',
              },
            ),
            assetSplits: Type.Optional(
              Type.Array(
                Type.Object({
                  date: Type.String({
                    description:
                      'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                  }),
                  factor: Type.Number({
                    exclusiveMinimum: 0,
                    description: 'The split factor of the asset at the date t',
                  }),
                }),
                {
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                },
              ),
            ),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/prices/adjusted/forward',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetDividends: Type.Optional(
              Type.Array(
                Type.Object({
                  amount: Type.Number({
                    exclusiveMinimum: 0,
                    description: 'The dividend amount distributed by the asset at the date t',
                  }),
                  date: Type.String({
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
            assetPrices: Type.Array(
              Type.Object({
                close: Type.Number({
                  exclusiveMinimum: 0,
                  description: 'The unadjusted close price of the asset at the date t',
                }),
                date: Type.String({
                  description: 'The date corresponding to the date t in format YYYY-MM-DD',
                }),
              }),
              {
                minItems: 1,
                description:
                  'assetPrices[t] contains price information for the asset at the date t',
              },
            ),
            assetSplits: Type.Optional(
              Type.Array(
                Type.Object({
                  date: Type.String({
                    description:
                      'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                  }),
                  factor: Type.Number({
                    exclusiveMinimum: 0,
                    description: 'The split factor of the asset at the date t',
                  }),
                }),
                {
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                },
              ),
            ),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns/average',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetReturns: Type.Array(Type.Number(), {
              minItems: 1,
              description: 'assetReturns[t] is the return of the asset at the time t',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns/simulation/bootstrap',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetReturns: Type.Array(Type.Number(), {
              minItems: 2,
              description:
                'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
            }),
          }),
          { minItems: 2 },
        ),
        bootstrapAverageBlockLength: Type.Optional(
          Type.Number({
            minimum: 1,
            description:
              "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
          }),
        ),
        bootstrapBlockLength: Type.Optional(
          Type.Integer({
            minimum: 2,
            description:
              "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
          }),
        ),
        bootstrapMethod: Type.Optional(
          Type.Union(
            [Type.Literal('iid'), Type.Literal('circularBlock'), Type.Literal('stationaryBlock')],
            { description: 'The bootstrap method to use', default: 'stationaryBlock' },
          ),
        ),
        simulations: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'The number of simulations to perform',
            default: 25,
          }),
        ),
        simulationsLength: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/skewness',
    tbValidator(
      'json',
      Type.Object({
        assets: Type.Array(
          Type.Object({
            assetReturns: Type.Array(Type.Number(), {
              minItems: 3,
              description: 'assetReturns[t] is the return of the asset at the time t',
            }),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/variance',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          assets: Type.Array(
            Type.Object({
              assetReturns: Type.Array(Type.Number(), {
                minItems: 2,
                description: 'assetReturns[t] is the return of the asset at the time t',
              }),
            }),
            { minItems: 1 },
          ),
        }),
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        }),
        Type.Object({
          assets: Type.Array(
            Type.Object({
              assetVolatility: Type.Number({ minimum: 0, description: 'The asset volatility' }),
            }),
            { minItems: 1 },
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/volatility',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          assets: Type.Array(
            Type.Object({
              assetReturns: Type.Array(Type.Number(), {
                minItems: 2,
                description: 'assetReturns[t] is the return of the asset at the time t',
              }),
            }),
            { minItems: 1 },
          ),
        }),
        Type.Object({
          assets: Type.Integer({ minimum: 2, description: 'The number of assets' }),
          assetsCovarianceMatrix: Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
            minItems: 2,
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        }),
        Type.Object({
          assets: Type.Array(
            Type.Object({
              assetVariance: Type.Number({ minimum: 0, description: 'The asset variance' }),
            }),
            { minItems: 1 },
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
