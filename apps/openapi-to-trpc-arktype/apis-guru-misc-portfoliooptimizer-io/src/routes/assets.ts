import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const assetsRouter = t.router({
  postAssetsAnalysisAbsorptionRatio: t.procedure
    .input(
      type({
        assets: type('number.integer >= 1').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
        'assetsCovarianceMatrixEigenvectors?': type({
          'eigenvectorsRetained?': type('number.integer >= 1').describe(
            'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
          ),
        }),
      }),
    )
    .output(
      type({
        assetsAbsorptionRatio: type('number').describe(
          'The absorption ratio of the universe of assets',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsAnalysisTurbulenceIndex: t.procedure
    .input(
      type({
        assets: type('number.integer >= 1').describe('The number of assets'),
        assetsAverageReturns: type('number[]')
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
          ),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
          ),
        assetsReturns: type('number[]')
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
          ),
      }),
    )
    .output(
      type({
        assetsTurbulenceIndex: type('number').describe(
          'the turbulence index of the universe of assets',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrix: t.procedure
    .input(
      type(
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
        }),
      ).or(
        type({
          assets: type('number.integer >= 2').describe('The number of assets'),
          assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            ),
        }),
      ),
    )
    .output(
      type({
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixBounds: t.procedure
    .input(
      type({
        assets: 'number.integer >= 2',
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        assetsGroup: type('number.integer >= 1[]')
          .and(type('unknown[] >= 2'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('assetsGroup[k] is the indexes of the assets belonging to the assets group'),
      }),
    )
    .output(
      type({
        assetsCorrelationMatrixLowerBounds: type(
          type(type('number[]').and(type('unknown[] >= 2'))).array(),
        )
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrixLowerBounds[i][j] is the lower bound of the correlation between the asset i and the asset j',
          ),
        assetsCorrelationMatrixUpperBounds: type(
          type(type('number[]').and(type('unknown[] >= 2'))).array(),
        )
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrixUpperBounds[i][j] is the upper bound of the correlation between the asset i and the asset j',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixDenoised: t.procedure
    .input(
      type({
        assets: 'number.integer >= 2',
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        assetsCorrelationMatrixAspectRatio: type('number > 0').describe(
          'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
        ),
        'denoisingMethod?': type("'eigenvaluesClipping'").describe(
          'The method used to denoise the asset correlation matrix',
        ),
      }),
    )
    .output(
      type({
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixDistance: t.procedure
    .input(
      type({
        assets: 'number.integer >= 2',
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        'distanceMetric?': type("'euclidean' | 'correlationMatrix' | 'bures'").describe(
          'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
        ),
        referenceCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
          ),
      }),
    )
    .output(
      type({
        assetsCorrelationMatrixDistance: type('number >= 0').describe(
          'The computed distance between the two correlation matrices',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixEffectiveRank: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
      }),
    )
    .output(
      type({
        assetsCorrelationMatrixEffectiveRank: type(
          type(type('number[]').and(type('unknown[] >= 2'))).array(),
        )
          .and(type('unknown[] >= 2'))
          .describe('The effective rank of the asset correlation matrix'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixInformativeness: t.procedure
    .input(
      type({
        assets: 'number.integer >= 2',
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        'distanceMetric?': type("'euclidean' | 'correlationMatrix' | 'bures'").describe(
          'The distance metric to use to compute the informativeness of the asset correlation matrix',
        ),
      }),
    )
    .output(
      type({
        assetsCorrelationMatrixInformativeness: type('number >= 0').describe(
          'The informativeness of the asset correlation matrix',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixNearest: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsApproximateCorrelationMatrix: type(
          type(type('number[]').and(type('unknown[] >= 2'))).array(),
        )
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
          ),
        'assetsFixedCorrelations?': type(type('number.integer[]').and(type('unknown[] == 2')))
          .array()
          .describe(
            'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
          ),
      }),
    )
    .output(
      type({
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixRandom: t.procedure
    .input(type({ assets: type('number.integer >= 2').describe('The number of assets') }))
    .output(
      type({
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixShrinkage: t.procedure
    .input(
      type(
        type({
          assets: 'number.integer >= 2',
          assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            ),
          shrinkageFactor: type('number >= 0 & number <= 1').describe('The shrinkage factor'),
          targetEquicorrelationMatrix: type(
            "'minimumEquicorrelationMatrix' | 'zeroEquicorrelationMatrix' | 'maximumEquicorrelationMatrix'",
          ).describe('The shrinkage target correlation matrix'),
        }),
      ).or(
        type({
          assets: 'number.integer >= 2',
          assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            ),
          shrinkageFactor: 'number >= 0 & number <= 1',
          targetCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'targetCorrelationMatrix[i][j] is the target correlation between the asset i and the asset j',
            ),
        }),
      ),
    )
    .output(
      type({
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixTheoryImplied: t.procedure
    .input(
      type({
        assets: type(
          type(
            type({
              assetHierarchicalClassification: type(type('string | number.integer').array())
                .and(type('1 <= unknown[] <= 4'))
                .describe(
                  'assetHierarchicalClassification[i] is the i+1-th level of the hierarchical classification of the asset, from the most generic classification to the most specific classification; all the assetHierarchicalClassification arrays must have the same length',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 2')),
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
        'clusteringMethod?': type(
          "'singleLinkage' | 'averageLinkage' | 'completeLinkage' | 'wardLinkage'",
        ).describe('The hierarchical clustering method to use'),
      }),
    )
    .output(
      type({
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCorrelationMatrixValidation: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          ),
      }),
    )
    .output(
      type({
        message: type(
          "'valid correlation matrix' | 'invalid correlation matrix - non symmetric matrix' | 'invalid correlation matrix - non positive diagonal elements' | 'invalid correlation matrix - non positive semi-definite matrix'",
        ).describe('Indicates whether the matrix is a valid correlation matrix'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrix: t.procedure
    .input(
      type(
        type(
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
          }),
        ).or(
          type({
            assets: type('number.integer >= 2').describe('The number of assets'),
            assetsCorrelationMatrix: type(
              type(type('number[]').and(type('unknown[] >= 2'))).array(),
            )
              .and(type('unknown[] >= 2'))
              .describe(
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
              ),
            assetsVariances: type('number >= 0[]')
              .and(type('unknown[] >= 2'))
              .describe('assetsVariances[i] is the variance of the asset i'),
          }),
        ),
      ).or(
        type({
          assets: type('number.integer >= 2').describe('The number of assets'),
          assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
            .and(type('unknown[] >= 2'))
            .describe(
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            ),
          assetsVolatilities: type('number >= 0[]')
            .and(type('unknown[] >= 2'))
            .describe('assetsVolatilities[i] is the volatility of the asset i'),
        }),
      ),
    )
    .output(
      type({
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixEffectiveRank: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
      }),
    )
    .output(
      type({
        assetsCovarianceMatrixEffectiveRank: type(
          type(type('number[]').and(type('unknown[] >= 2'))).array(),
        )
          .and(type('unknown[] >= 2'))
          .describe('The effective rank of the asset covariance matrix'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixExponentiallyWeighted: t.procedure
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
        'decayFactor?': type('number > 0 & number < 1').describe('The exponential decay factor'),
      }),
    )
    .output(
      type({
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsCovarianceMatrixValidation: t.procedure
    .input(
      type({
        assets: type('number.integer >= 2').describe('The number of assets'),
        assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          ),
      }),
    )
    .output(
      type({
        message: type(
          "'valid covariance matrix' | 'invalid covariance matrix - non symmetric matrix' | 'invalid covariance matrix - non positive diagonal elements' | 'invalid covariance matrix - non positive semi-definite matrix'",
        ).describe('Indicates whether the matrix is a valid covariance matrix'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsKurtosis: t.procedure
    .input(
      type({
        assets: type(
          type(
            type({
              assetReturns: type('number[]')
                .and(type('unknown[] >= 4'))
                .describe('assetReturns[t] is the return of the asset at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .output(
      type({
        assets: type(
          type({ assetKurtosis: type('number').describe('The kurtosis of the asset') }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsPricesAdjusted: t.procedure
    .input(
      type({
        assets: type(
          type(
            type({
              'assetDividends?': type(
                type({
                  amount: type('number > 0').describe(
                    'The dividend amount distributed by the asset at the date t',
                  ),
                  date: type('string').describe(
                    'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                  ),
                }),
              )
                .array()
                .describe(
                  'assetDividends[t] contains dividend information for the asset at the date t',
                ),
              assetPrices: type(
                type(
                  type({
                    close: type('number > 0').describe(
                      'The unadjusted close price of the asset at the date t',
                    ),
                    date: type('string').describe(
                      'The date corresponding to the date t in format YYYY-MM-DD',
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .describe('assetPrices[t] contains price information for the asset at the date t'),
              'assetSplits?': type(
                type({
                  date: type('string').describe(
                    'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                  ),
                  factor: type('number > 0').describe(
                    'The split factor of the asset at the date t',
                  ),
                }),
              )
                .array()
                .describe('assetSplits[t] contains split information for the asset at the date t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .output(
      type({
        assets: type(
          type({
            assetAdjustedPrices: type(
              type(
                type({
                  date: type('string').describe(
                    'The date corresponding to the date t in format YYYY-MM-DD',
                  ),
                  'dividendAdjustedClose?': type('number > 0').describe(
                    'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                  ),
                  fullyAdjustedClose: type('number > 0').describe(
                    'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                  ),
                  'splitAdjustedClose?': type('number > 0').describe(
                    'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe(
                'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
              ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsPricesAdjustedForward: t.procedure
    .input(
      type({
        assets: type(
          type(
            type({
              'assetDividends?': type(
                type({
                  amount: type('number > 0').describe(
                    'The dividend amount distributed by the asset at the date t',
                  ),
                  date: type('string').describe(
                    'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                  ),
                }),
              )
                .array()
                .describe(
                  'assetDividends[t] contains dividend information for the asset at the date t',
                ),
              assetPrices: type(
                type(
                  type({
                    close: type('number > 0').describe(
                      'The unadjusted close price of the asset at the date t',
                    ),
                    date: type('string').describe(
                      'The date corresponding to the date t in format YYYY-MM-DD',
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .describe('assetPrices[t] contains price information for the asset at the date t'),
              'assetSplits?': type(
                type({
                  date: type('string').describe(
                    'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                  ),
                  factor: type('number > 0').describe(
                    'The split factor of the asset at the date t',
                  ),
                }),
              )
                .array()
                .describe('assetSplits[t] contains split information for the asset at the date t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .output(
      type({
        assets: type(
          type({
            assetAdjustedPrices: type(
              type(
                type({
                  date: type('string').describe(
                    'The date corresponding to the date t in format YYYY-MM-DD',
                  ),
                  'dividendAdjustedClose?': type('number > 0').describe(
                    'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                  ),
                  fullyAdjustedClose: type('number > 0').describe(
                    'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                  ),
                  'splitAdjustedClose?': type('number > 0').describe(
                    'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe(
                'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
              ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturns: t.procedure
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
      }),
    )
    .output(
      type({
        assets: type(
          type({
            assetReturns: type('number[]').describe(
              'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturnsAverage: t.procedure
    .input(
      type({
        assets: type(
          type(
            type({
              assetReturns: type('number[]')
                .and(type('unknown[] >= 1'))
                .describe('assetReturns[t] is the return of the asset at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .output(
      type({
        assets: type(
          type({
            assetAverageReturn: type('number').describe(
              'The arithmetic average return of the asset',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsReturnsSimulationBootstrap: t.procedure
    .input(
      type({
        assets: type(
          type(
            type({
              assetReturns: type('number[]')
                .and(type('unknown[] >= 2'))
                .describe(
                  'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
                ),
            }),
          ).array(),
        ).and(type('unknown[] >= 2')),
        'bootstrapAverageBlockLength?': type('number >= 1').describe(
          "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
        ),
        'bootstrapBlockLength?': type('number.integer >= 2').describe(
          "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
        ),
        'bootstrapMethod?': type("'iid' | 'circularBlock' | 'stationaryBlock'").describe(
          'The bootstrap method to use',
        ),
        'simulations?': type('number.integer >= 1').describe(
          'The number of simulations to perform',
        ),
        'simulationsLength?': type('number.integer >= 1').describe(
          'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
        ),
      }),
    )
    .output(
      type({
        simulations: type(
          type({
            assets: type(
              type({
                assetReturns: type('number[]').describe(
                  'assetReturns[t] is the simulated return of the i-th asset for the t-th time period, in percentage',
                ),
              }),
            )
              .array()
              .describe('assets[i] is the data for the i-th asset'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsSkewness: t.procedure
    .input(
      type({
        assets: type(
          type(
            type({
              assetReturns: type('number[]')
                .and(type('unknown[] >= 3'))
                .describe('assetReturns[t] is the return of the asset at the time t'),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .output(
      type({
        assets: type(
          type({ assetSkewness: type('number').describe('The skewness of the asset') }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsVariance: t.procedure
    .input(
      type(
        type(
          type({
            assets: type(
              type(
                type({
                  assetReturns: type('number[]')
                    .and(type('unknown[] >= 2'))
                    .describe('assetReturns[t] is the return of the asset at the time t'),
                }),
              ).array(),
            ).and(type('unknown[] >= 1')),
          }),
        ).or(
          type({
            assets: type('number.integer >= 2').describe('The number of assets'),
            assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
              .and(type('unknown[] >= 2'))
              .describe(
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              ),
          }),
        ),
      ).or(
        type({
          assets: type(
            type(
              type({ assetVolatility: type('number >= 0').describe('The asset volatility') }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ),
    )
    .output(
      type({
        assets: type(
          type({ assetVariance: type('number >= 0').describe('The variance of the asset') }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetsVolatility: t.procedure
    .input(
      type(
        type(
          type({
            assets: type(
              type(
                type({
                  assetReturns: type('number[]')
                    .and(type('unknown[] >= 2'))
                    .describe('assetReturns[t] is the return of the asset at the time t'),
                }),
              ).array(),
            ).and(type('unknown[] >= 1')),
          }),
        ).or(
          type({
            assets: type('number.integer >= 2').describe('The number of assets'),
            assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
              .and(type('unknown[] >= 2'))
              .describe(
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
              ),
          }),
        ),
      ).or(
        type({
          assets: type(
            type(
              type({ assetVariance: type('number >= 0').describe('The asset variance') }),
            ).array(),
          ).and(type('unknown[] >= 1')),
        }),
      ),
    )
    .output(
      type({
        assets: type(
          type({ assetVolatility: type('number >= 0').describe('The volatility of the asset') }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
