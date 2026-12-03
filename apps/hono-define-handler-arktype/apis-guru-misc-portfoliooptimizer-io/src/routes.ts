import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeyAuthSecurityScheme = {
  description:
    'An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n',
  in: 'header',
  name: 'X-API-Key',
  type: 'apiKey',
}

export const postAssetsAnalysisAbsorptionRatioHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsAbsorptionRatio: type('number').describe(
        'The absorption ratio of the universe of assets',
      ),
    })['~standard'],
  },
})

export const postAssetsAnalysisTurbulenceIndexHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsTurbulenceIndex: type('number').describe(
        'the turbulence index of the universe of assets',
      ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixBoundsHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixDenoisedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
        ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixDistanceHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrixDistance: type('number >= 0').describe(
        'The computed distance between the two correlation matrices',
      ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixEffectiveRankHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type('number.integer >= 2').describe('The number of assets'),
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrixEffectiveRank: type(
        type(type('number[]').and(type('unknown[] >= 2'))).array(),
      )
        .and(type('unknown[] >= 2'))
        .describe('The effective rank of the asset correlation matrix'),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixInformativenessHandler = defineHandler({
  json: {
    '~standard': type({
      assets: 'number.integer >= 2',
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
      'distanceMetric?': type("'euclidean' | 'correlationMatrix' | 'bures'").describe(
        'The distance metric to use to compute the informativeness of the asset correlation matrix',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrixInformativeness: type('number >= 0').describe(
        'The informativeness of the asset correlation matrix',
      ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixNearestHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixRandomHandler = defineHandler({
  json: {
    '~standard': type({ assets: type('number.integer >= 2').describe('The number of assets') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixShrinkageHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixTheoryImpliedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
    })['~standard'],
  },
})

export const postAssetsCorrelationMatrixValidationHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type('number.integer >= 2').describe('The number of assets'),
      assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      message: type(
        "'valid correlation matrix' | 'invalid correlation matrix - non symmetric matrix' | 'invalid correlation matrix - non positive diagonal elements' | 'invalid correlation matrix - non positive semi-definite matrix'",
      ).describe('Indicates whether the matrix is a valid correlation matrix'),
    })['~standard'],
  },
})

export const postAssetsCovarianceMatrixHandler = defineHandler({
  json: {
    '~standard': type(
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
          assetsCorrelationMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        ),
    })['~standard'],
  },
})

export const postAssetsCovarianceMatrixEffectiveRankHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type('number.integer >= 2').describe('The number of assets'),
      assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsCovarianceMatrixEffectiveRank: type(
        type(type('number[]').and(type('unknown[] >= 2'))).array(),
      )
        .and(type('unknown[] >= 2'))
        .describe('The effective rank of the asset covariance matrix'),
    })['~standard'],
  },
})

export const postAssetsCovarianceMatrixExponentiallyWeightedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
        ),
    })['~standard'],
  },
})

export const postAssetsCovarianceMatrixValidationHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type('number.integer >= 2').describe('The number of assets'),
      assetsCovarianceMatrix: type(type(type('number[]').and(type('unknown[] >= 2'))).array())
        .and(type('unknown[] >= 2'))
        .describe(
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      message: type(
        "'valid covariance matrix' | 'invalid covariance matrix - non symmetric matrix' | 'invalid covariance matrix - non positive diagonal elements' | 'invalid covariance matrix - non positive semi-definite matrix'",
      ).describe('Indicates whether the matrix is a valid covariance matrix'),
    })['~standard'],
  },
})

export const postAssetsKurtosisHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type(
        type(
          type({
            assetReturns: type('number[]')
              .and(type('unknown[] >= 4'))
              .describe('assetReturns[t] is the return of the asset at the time t'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assets: type(
        type({ assetKurtosis: type('number').describe('The kurtosis of the asset') }),
      ).array(),
    })['~standard'],
  },
})

export const postAssetsPricesAdjustedHandler = defineHandler({
  json: {
    '~standard': type({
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
                factor: type('number > 0').describe('The split factor of the asset at the date t'),
              }),
            )
              .array()
              .describe('assetSplits[t] contains split information for the asset at the date t'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postAssetsPricesAdjustedForwardHandler = defineHandler({
  json: {
    '~standard': type({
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
                factor: type('number > 0').describe('The split factor of the asset at the date t'),
              }),
            )
              .array()
              .describe('assetSplits[t] contains split information for the asset at the date t'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postAssetsReturnsHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type(
        type(
          type({
            assetPrices: type('number > 0[]')
              .and(type('unknown[] >= 2'))
              .describe('assetPrices[t] is the price of the asset at the time t'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assets: type(
        type({
          assetReturns: type('number[]').describe(
            'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postAssetsReturnsAverageHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type(
        type(
          type({
            assetReturns: type('number[]')
              .and(type('unknown[] >= 1'))
              .describe('assetReturns[t] is the return of the asset at the time t'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assets: type(
        type({
          assetAverageReturn: type('number').describe('The arithmetic average return of the asset'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postAssetsReturnsSimulationBootstrapHandler = defineHandler({
  json: {
    '~standard': type({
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
      'simulations?': type('number.integer >= 1').describe('The number of simulations to perform'),
      'simulationsLength?': type('number.integer >= 1').describe(
        'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postAssetsSkewnessHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type(
        type(
          type({
            assetReturns: type('number[]')
              .and(type('unknown[] >= 3'))
              .describe('assetReturns[t] is the return of the asset at the time t'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assets: type(
        type({ assetSkewness: type('number').describe('The skewness of the asset') }),
      ).array(),
    })['~standard'],
  },
})

export const postAssetsVarianceHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      assets: type(
        type({ assetVariance: type('number >= 0').describe('The variance of the asset') }),
      ).array(),
    })['~standard'],
  },
})

export const postAssetsVolatilityHandler = defineHandler({
  json: {
    '~standard': type(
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
          type(type({ assetVariance: type('number >= 0').describe('The asset variance') })).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      assets: type(
        type({ assetVolatility: type('number >= 0').describe('The volatility of the asset') }),
      ).array(),
    })['~standard'],
  },
})

export const postFactorsResidualizationHandler = defineHandler({
  json: {
    '~standard': type({
      factors: type(
        type(
          type({
            factorReturns: type('number[]')
              .and(type('unknown[] >= 2'))
              .describe(
                'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
              ),
          }),
        ).array(),
      ).and(type('unknown[] >= 2')),
      residualizedFactor: type('number.integer >= 1').describe(
        'The index of the factor to residualize',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      residualizedFactorReturns: type('number[]').describe(
        'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
      ),
    })['~standard'],
  },
})

export const postPortfolioAnalysisAlphaHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioAlpha: type('number').describe(
              "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisBetaHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioBeta: type('number').describe(
              'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisConditionalValueAtRiskHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioConditionalValueAtRisk: type('number').describe(
              'The conditional value at risk of the portfolio',
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisContributionsReturnHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postPortfolioAnalysisContributionsRiskHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postPortfolioAnalysisCorrelationSpectrumHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioCorrelationSpectrum: type(type('number >= -1 & number <= 1').array())
            .and(type('unknown[] >= 2'))
            .describe('The correlation spectrum of the portfolio'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postPortfolioAnalysisDiversificationRatioHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioDiversificationRatio: type('number >= 0').describe(
            'The diversification ratio of the portfolio',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postPortfolioAnalysisDrawdownsHandler = defineHandler({
  json: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioValues: type('number > 0[]').describe(
              'portfolioValues[t] is the value of the portfolio at the time t',
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioDrawdowns: type('number >= 0[]')
            .and(type('unknown[] >= 1'))
            .describe('portfolioDrawdowns[t] is the value of the drawdown function at the time t'),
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
    })['~standard'],
  },
})

export const postPortfolioAnalysisEffectiveNumberOfBetsHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioEffectiveNumberOfBets: type('number >= 0').describe(
            'The effective number of bets of the portfolio',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postPortfolioAnalysisFactorsExposuresHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioAlpha: type('number').describe(
              'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
            ),
            portfolioBetas: type('number[]')
              .and(type('unknown[] >= 1'))
              .describe('The portfolio betas, which correspond to the portfolio factor exposures'),
            portfolioRSquared: type('number').describe(
              'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisMeanVarianceEfficientFrontierHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postPortfolioAnalysisReturnHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioReturn: type('number').describe('The arithmetic return of the portfolio'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisReturnsAverageHandler = defineHandler({
  json: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioValues: type('number > 0[]').describe(
              'portfolioValues[t] is the value of the portfolio at the time t',
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioAverageReturn: type('number').describe(
            'The arithmetic average return of the portfolio',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postPortfolioAnalysisSharpeRatioHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioSharpeRatio: type('number').describe('The Sharpe ratio of the portfolio'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisSharpeRatioBiasAdjustedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioBiasAdjustedSharpeRatio: type('number').describe(
              'The bias-adjusted Sharpe ratio of the portfolio',
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisSharpeRatioConfidenceIntervalHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postPortfolioAnalysisSharpeRatioProbabilisticHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioProbabilisticSharpeRatio: type('number').describe(
              'The probabilistic Sharpe ratio of the portfolio, in percentage',
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthHandler =
  defineHandler({
    json: {
      '~standard': type(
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
      )['~standard'],
    },
    response: {
      '~standard': type({
        portfolios: type(
          type(
            type({
              portfolioSharpeRatioMinimumTrackRecordLength: type('number').describe(
                'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      })['~standard'],
    },
  })

export const postPortfolioAnalysisTrackingErrorHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioTrackingError: type('number >= 0').describe(
              'The tracking error of the portfolio',
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisUlcerIndexHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({ portfolioUlcerIndex: type('number').describe('The Ulcer Index of the portfolio') }),
      ).array(),
    })['~standard'],
  },
})

export const postPortfolioAnalysisUlcerPerformanceIndexHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioUlcerPerformanceIndex: type('number').describe(
            'The Ulcer Performance Index of the portfolio',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postPortfolioAnalysisValueAtRiskHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioValueAtRisk: type('number').describe('The value at risk of the portfolio'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioAnalysisVolatilityHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type(
          type({
            portfolioVolatility: type('number >= 0').describe('The volatility of the portfolio'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postPortfolioConstructionInvestableHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsPositions: type('number >= 0[]')
        .and(type('unknown[] >= 2'))
        .describe('assetsPositions[i] is the number of shares of the asset i in the portfolio'),
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioConstructionMimickingHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioConstructionRandomHandler = defineHandler({
  json: {
    '~standard': type({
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
      'portfolios?': type('number.integer >= 1').describe('The number of portfolios to construct'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postPortfolioOptimizationEqualRiskContributionsHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationEqualSharpeRatioContributionsHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationEqualVolatilityWeightedHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type('number.integer >= 2').describe('The number of assets'),
      assetsVolatilities: type('number >= 0[]')
        .and(type('unknown[] >= 2'))
        .describe('assetsVolatilities[i] is the volatility of the asset i'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationEqualWeightedHandler = defineHandler({
  json: {
    '~standard': type({ assets: type('number.integer >= 2').describe('The number of assets') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationHierarchicalRiskParityHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationHierarchicalRiskParityClusteringBasedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationInverseVarianceWeightedHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type('number.integer >= 2').describe('The number of assets'),
      assetsVariances: type('number >= 0[]')
        .and(type('unknown[] >= 2'))
        .describe('assetsVariances[i] is the variance of the asset i'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationInverseVolatilityWeightedHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type('number.integer >= 2').describe('The number of assets'),
      assetsVolatilities: type('number >= 0[]')
        .and(type('unknown[] >= 2'))
        .describe('assetsVolatilities[i] is the volatility of the asset i'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMarketCapitalizationWeightedHandler = defineHandler({
  json: {
    '~standard': type({
      assets: type('number.integer >= 2').describe('The number of assets'),
      assetsMarketCapitalizations: type('number >= 0[]')
        .and(type('unknown[] >= 2'))
        .describe('assetsMarketCapitalizations[i] is the market capitalization of the asset i'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMaximumDecorrelationHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMaximumReturnHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMaximumReturnDiversifiedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMaximumReturnSubsetResamplingBasedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMaximumSharpeRatioHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMaximumSharpeRatioDiversifiedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedHandler =
  defineHandler({
    json: {
      '~standard': type({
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
      })['~standard'],
    },
    response: {
      '~standard': type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      })['~standard'],
    },
  })

export const postPortfolioOptimizationMaximumUlcerPerformanceIndexHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMeanVarianceEfficientHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMeanVarianceEfficientDiversifiedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedHandler =
  defineHandler({
    json: {
      '~standard': type({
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
      })['~standard'],
    },
    response: {
      '~standard': type({
        assetsWeights: type(type('number >= 0 & number <= 1').array())
          .and(type('unknown[] >= 2'))
          .describe(
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          ),
      })['~standard'],
    },
  })

export const postPortfolioOptimizationMinimumCorrelationHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMinimumUlcerIndexHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMinimumVarianceHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMinimumVarianceDiversifiedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioOptimizationMostDiversifiedHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      assetsWeights: type(type('number >= 0 & number <= 1').array())
        .and(type('unknown[] >= 2'))
        .describe('assetsWeights[i] is the weight of the asset i in the portfolio, in percentage'),
    })['~standard'],
  },
})

export const postPortfolioSimulationRebalancingDriftWeightHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioValues: type('number >= 0[]').describe(
            'portfolioValues[t] is the value of the portfolio at the time t',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postPortfolioSimulationRebalancingFixedWeightHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioValues: type('number >= 0[]').describe(
            'portfolioValues[t] is the value of the portfolio at the time t',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postPortfolioSimulationRebalancingRandomWeightHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      portfolios: type(
        type({
          portfolioValues: type('number >= 0[]').describe(
            'portfolioValues[t] is the value of the portfolio at the time t',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})
