import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiKeyAuthSecurityScheme = {
  description:
    'An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n',
  in: 'header',
  name: 'X-API-Key',
  type: 'apiKey',
}

export const postAssetsAnalysisAbsorptionRatioHandler = defineHandler({
  json: v.object({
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
    assetsCovarianceMatrixEigenvectors: v.optional(
      v.partial(
        v.object({
          eigenvectorsRetained: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
            ),
          ),
        }),
      ),
    ),
  }),
  response: v.object({
    assetsAbsorptionRatio: v.pipe(
      v.number(),
      v.description('The absorption ratio of the universe of assets'),
    ),
  }),
})

export const postAssetsAnalysisTurbulenceIndexHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The number of assets'),
    ),
    assetsAverageReturns: v.pipe(
      v.pipe(v.array(v.number()), v.minLength(2)),
      v.description(
        'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
      ),
    ),
    assetsCovarianceMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
      ),
    ),
    assetsReturns: v.pipe(
      v.pipe(v.array(v.number()), v.minLength(2)),
      v.description(
        'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
      ),
    ),
  }),
  response: v.object({
    assetsTurbulenceIndex: v.pipe(
      v.number(),
      v.description('the turbulence index of the universe of assets'),
    ),
  }),
})

export const postAssetsCorrelationMatrixHandler = defineHandler({
  json: v.union([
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
    }),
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
    }),
  ]),
  response: v.object({
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
  }),
})

export const postAssetsCorrelationMatrixBoundsHandler = defineHandler({
  json: v.object({
    assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
    assetsGroup: v.pipe(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.minLength(2),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('assetsGroup[k] is the indexes of the assets belonging to the assets group'),
    ),
  }),
  response: v.object({
    assetsCorrelationMatrixLowerBounds: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrixLowerBounds[i][j] is the lower bound of the correlation between the asset i and the asset j',
      ),
    ),
    assetsCorrelationMatrixUpperBounds: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrixUpperBounds[i][j] is the upper bound of the correlation between the asset i and the asset j',
      ),
    ),
  }),
})

export const postAssetsCorrelationMatrixDenoisedHandler = defineHandler({
  json: v.object({
    assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
    assetsCorrelationMatrixAspectRatio: v.pipe(
      v.pipe(v.number(), v.gtValue(0)),
      v.description(
        'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
      ),
    ),
    denoisingMethod: v.pipe(
      v.optional(v.literal('eigenvaluesClipping'), 'eigenvaluesClipping'),
      v.description('The method used to denoise the asset correlation matrix'),
    ),
  }),
  response: v.object({
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
      ),
    ),
  }),
})

export const postAssetsCorrelationMatrixDistanceHandler = defineHandler({
  json: v.object({
    assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
    distanceMetric: v.pipe(
      v.optional(v.picklist(['euclidean', 'correlationMatrix', 'bures']), 'euclidean'),
      v.description(
        'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
      ),
    ),
    referenceCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
      ),
    ),
  }),
  response: v.object({
    assetsCorrelationMatrixDistance: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('The computed distance between the two correlation matrices'),
    ),
  }),
})

export const postAssetsCorrelationMatrixEffectiveRankHandler = defineHandler({
  json: v.object({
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
  }),
  response: v.object({
    assetsCorrelationMatrixEffectiveRank: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description('The effective rank of the asset correlation matrix'),
    ),
  }),
})

export const postAssetsCorrelationMatrixInformativenessHandler = defineHandler({
  json: v.object({
    assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
    distanceMetric: v.pipe(
      v.optional(v.picklist(['euclidean', 'correlationMatrix', 'bures']), 'euclidean'),
      v.description(
        'The distance metric to use to compute the informativeness of the asset correlation matrix',
      ),
    ),
  }),
  response: v.object({
    assetsCorrelationMatrixInformativeness: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('The informativeness of the asset correlation matrix'),
    ),
  }),
})

export const postAssetsCorrelationMatrixNearestHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2)),
      v.description('The number of assets'),
    ),
    assetsApproximateCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
      ),
    ),
    assetsFixedCorrelations: v.optional(
      v.pipe(
        v.array(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2))),
        v.description(
          'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
        ),
      ),
    ),
  }),
  response: v.object({
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
  }),
})

export const postAssetsCorrelationMatrixRandomHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2)),
      v.description('The number of assets'),
    ),
  }),
  response: v.object({
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
  }),
})

export const postAssetsCorrelationMatrixShrinkageHandler = defineHandler({
  json: v.union([
    v.object({
      assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
      assetsCorrelationMatrix: v.pipe(
        v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
        v.description(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
      ),
      shrinkageFactor: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        v.description('The shrinkage factor'),
      ),
      targetEquicorrelationMatrix: v.pipe(
        v.picklist([
          'minimumEquicorrelationMatrix',
          'zeroEquicorrelationMatrix',
          'maximumEquicorrelationMatrix',
        ]),
        v.description('The shrinkage target correlation matrix'),
      ),
    }),
    v.object({
      assets: v.pipe(v.number(), v.integer(), v.minValue(2)),
      assetsCorrelationMatrix: v.pipe(
        v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
        v.description(
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        ),
      ),
      shrinkageFactor: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      targetCorrelationMatrix: v.pipe(
        v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
        v.description(
          'targetCorrelationMatrix[i][j] is the target correlation between the asset i and the asset j',
        ),
      ),
    }),
  ]),
  response: v.object({
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
  }),
})

export const postAssetsCorrelationMatrixTheoryImpliedHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.array(
        v.object({
          assetHierarchicalClassification: v.pipe(
            v.pipe(
              v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
              v.minLength(1),
              v.maxLength(4),
            ),
            v.description(
              'assetHierarchicalClassification[i] is the i+1-th level of the hierarchical classification of the asset, from the most generic classification to the most specific classification; all the assetHierarchicalClassification arrays must have the same length',
            ),
          ),
        }),
      ),
      v.minLength(2),
    ),
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
    clusteringMethod: v.pipe(
      v.optional(
        v.picklist(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage']),
        'averageLinkage',
      ),
      v.description('The hierarchical clustering method to use'),
    ),
  }),
  response: v.object({
    assetsCorrelationMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      ),
    ),
  }),
})

export const postAssetsCorrelationMatrixValidationHandler = defineHandler({
  json: v.object({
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
  }),
  response: v.object({
    message: v.pipe(
      v.picklist([
        'valid correlation matrix',
        'invalid correlation matrix - non symmetric matrix',
        'invalid correlation matrix - non positive diagonal elements',
        'invalid correlation matrix - non positive semi-definite matrix',
      ]),
      v.description('Indicates whether the matrix is a valid correlation matrix'),
    ),
  }),
})

export const postAssetsCovarianceMatrixHandler = defineHandler({
  json: v.union([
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
    }),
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
      assetsVariances: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
        v.description('assetsVariances[i] is the variance of the asset i'),
      ),
    }),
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
      assetsVolatilities: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
        v.description('assetsVolatilities[i] is the volatility of the asset i'),
      ),
    }),
  ]),
  response: v.object({
    assetsCovarianceMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      ),
    ),
  }),
})

export const postAssetsCovarianceMatrixEffectiveRankHandler = defineHandler({
  json: v.object({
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
  }),
  response: v.object({
    assetsCovarianceMatrixEffectiveRank: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description('The effective rank of the asset covariance matrix'),
    ),
  }),
})

export const postAssetsCovarianceMatrixExponentiallyWeightedHandler = defineHandler({
  json: v.object({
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
    decayFactor: v.pipe(
      v.optional(v.pipe(v.number(), v.gtValue(0), v.ltValue(1)), 0.94),
      v.description('The exponential decay factor'),
    ),
  }),
  response: v.object({
    assetsCovarianceMatrix: v.pipe(
      v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
      v.description(
        'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
      ),
    ),
  }),
})

export const postAssetsCovarianceMatrixValidationHandler = defineHandler({
  json: v.object({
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
  }),
  response: v.object({
    message: v.pipe(
      v.picklist([
        'valid covariance matrix',
        'invalid covariance matrix - non symmetric matrix',
        'invalid covariance matrix - non positive diagonal elements',
        'invalid covariance matrix - non positive semi-definite matrix',
      ]),
      v.description('Indicates whether the matrix is a valid covariance matrix'),
    ),
  }),
})

export const postAssetsKurtosisHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.array(
        v.object({
          assetReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(4)),
            v.description('assetReturns[t] is the return of the asset at the time t'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
  response: v.object({
    assets: v.array(
      v.object({ assetKurtosis: v.pipe(v.number(), v.description('The kurtosis of the asset')) }),
    ),
  }),
})

export const postAssetsPricesAdjustedHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.array(
        v.object({
          assetDividends: v.optional(
            v.pipe(
              v.array(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description('The dividend amount distributed by the asset at the date t'),
                  ),
                  date: v.pipe(
                    v.string(),
                    v.description(
                      'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                    ),
                  ),
                }),
              ),
              v.description(
                'assetDividends[t] contains dividend information for the asset at the date t',
              ),
            ),
          ),
          assetPrices: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  close: v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description('The unadjusted close price of the asset at the date t'),
                  ),
                  date: v.pipe(
                    v.string(),
                    v.description('The date corresponding to the date t in format YYYY-MM-DD'),
                  ),
                }),
              ),
              v.minLength(1),
            ),
            v.description('assetPrices[t] contains price information for the asset at the date t'),
          ),
          assetSplits: v.optional(
            v.pipe(
              v.array(
                v.object({
                  date: v.pipe(
                    v.string(),
                    v.description(
                      'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                    ),
                  ),
                  factor: v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description('The split factor of the asset at the date t'),
                  ),
                }),
              ),
              v.description(
                'assetSplits[t] contains split information for the asset at the date t',
              ),
            ),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
  response: v.object({
    assets: v.array(
      v.object({
        assetAdjustedPrices: v.pipe(
          v.pipe(
            v.array(
              v.object({
                date: v.pipe(
                  v.string(),
                  v.description('The date corresponding to the date t in format YYYY-MM-DD'),
                ),
                dividendAdjustedClose: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description(
                      'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                    ),
                  ),
                ),
                fullyAdjustedClose: v.pipe(
                  v.pipe(v.number(), v.gtValue(0)),
                  v.description(
                    'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                  ),
                ),
                splitAdjustedClose: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description(
                      'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                    ),
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          v.description(
            'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
          ),
        ),
      }),
    ),
  }),
})

export const postAssetsPricesAdjustedForwardHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.array(
        v.object({
          assetDividends: v.optional(
            v.pipe(
              v.array(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description('The dividend amount distributed by the asset at the date t'),
                  ),
                  date: v.pipe(
                    v.string(),
                    v.description(
                      'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                    ),
                  ),
                }),
              ),
              v.description(
                'assetDividends[t] contains dividend information for the asset at the date t',
              ),
            ),
          ),
          assetPrices: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  close: v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description('The unadjusted close price of the asset at the date t'),
                  ),
                  date: v.pipe(
                    v.string(),
                    v.description('The date corresponding to the date t in format YYYY-MM-DD'),
                  ),
                }),
              ),
              v.minLength(1),
            ),
            v.description('assetPrices[t] contains price information for the asset at the date t'),
          ),
          assetSplits: v.optional(
            v.pipe(
              v.array(
                v.object({
                  date: v.pipe(
                    v.string(),
                    v.description(
                      'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                    ),
                  ),
                  factor: v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description('The split factor of the asset at the date t'),
                  ),
                }),
              ),
              v.description(
                'assetSplits[t] contains split information for the asset at the date t',
              ),
            ),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
  response: v.object({
    assets: v.array(
      v.object({
        assetAdjustedPrices: v.pipe(
          v.pipe(
            v.array(
              v.object({
                date: v.pipe(
                  v.string(),
                  v.description('The date corresponding to the date t in format YYYY-MM-DD'),
                ),
                dividendAdjustedClose: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description(
                      'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                    ),
                  ),
                ),
                fullyAdjustedClose: v.pipe(
                  v.pipe(v.number(), v.gtValue(0)),
                  v.description(
                    'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                  ),
                ),
                splitAdjustedClose: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.gtValue(0)),
                    v.description(
                      'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                    ),
                  ),
                ),
              }),
            ),
            v.minLength(1),
          ),
          v.description(
            'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
          ),
        ),
      }),
    ),
  }),
})

export const postAssetsReturnsHandler = defineHandler({
  json: v.object({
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
  }),
  response: v.object({
    assets: v.array(
      v.object({
        assetReturns: v.pipe(
          v.array(v.number()),
          v.description(
            'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
          ),
        ),
      }),
    ),
  }),
})

export const postAssetsReturnsAverageHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.array(
        v.object({
          assetReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description('assetReturns[t] is the return of the asset at the time t'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
  response: v.object({
    assets: v.array(
      v.object({
        assetAverageReturn: v.pipe(
          v.number(),
          v.description('The arithmetic average return of the asset'),
        ),
      }),
    ),
  }),
})

export const postAssetsReturnsSimulationBootstrapHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.array(
        v.object({
          assetReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
            ),
          ),
        }),
      ),
      v.minLength(2),
    ),
    bootstrapAverageBlockLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(1)),
        v.description(
          "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
        ),
      ),
    ),
    bootstrapBlockLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2)),
        v.description(
          "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
        ),
      ),
    ),
    bootstrapMethod: v.pipe(
      v.optional(v.picklist(['iid', 'circularBlock', 'stationaryBlock']), 'stationaryBlock'),
      v.description('The bootstrap method to use'),
    ),
    simulations: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 25),
      v.description('The number of simulations to perform'),
    ),
    simulationsLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
        ),
      ),
    ),
  }),
  response: v.object({
    simulations: v.array(
      v.object({
        assets: v.pipe(
          v.array(
            v.object({
              assetReturns: v.pipe(
                v.array(v.number()),
                v.description(
                  'assetReturns[t] is the simulated return of the i-th asset for the t-th time period, in percentage',
                ),
              ),
            }),
          ),
          v.description('assets[i] is the data for the i-th asset'),
        ),
      }),
    ),
  }),
})

export const postAssetsSkewnessHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.array(
        v.object({
          assetReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(3)),
            v.description('assetReturns[t] is the return of the asset at the time t'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
  response: v.object({
    assets: v.array(
      v.object({ assetSkewness: v.pipe(v.number(), v.description('The skewness of the asset')) }),
    ),
  }),
})

export const postAssetsVarianceHandler = defineHandler({
  json: v.union([
    v.object({
      assets: v.pipe(
        v.array(
          v.object({
            assetReturns: v.pipe(
              v.pipe(v.array(v.number()), v.minLength(2)),
              v.description('assetReturns[t] is the return of the asset at the time t'),
            ),
          }),
        ),
        v.minLength(1),
      ),
    }),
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
    }),
    v.object({
      assets: v.pipe(
        v.array(
          v.object({
            assetVolatility: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description('The asset volatility'),
            ),
          }),
        ),
        v.minLength(1),
      ),
    }),
  ]),
  response: v.object({
    assets: v.array(
      v.object({
        assetVariance: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The variance of the asset'),
        ),
      }),
    ),
  }),
})

export const postAssetsVolatilityHandler = defineHandler({
  json: v.union([
    v.object({
      assets: v.pipe(
        v.array(
          v.object({
            assetReturns: v.pipe(
              v.pipe(v.array(v.number()), v.minLength(2)),
              v.description('assetReturns[t] is the return of the asset at the time t'),
            ),
          }),
        ),
        v.minLength(1),
      ),
    }),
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
    }),
    v.object({
      assets: v.pipe(
        v.array(
          v.object({
            assetVariance: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description('The asset variance'),
            ),
          }),
        ),
        v.minLength(1),
      ),
    }),
  ]),
  response: v.object({
    assets: v.array(
      v.object({
        assetVolatility: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The volatility of the asset'),
        ),
      }),
    ),
  }),
})

export const postFactorsResidualizationHandler = defineHandler({
  json: v.object({
    factors: v.pipe(
      v.array(
        v.object({
          factorReturns: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(2)),
            v.description(
              'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
            ),
          ),
        }),
      ),
      v.minLength(2),
    ),
    residualizedFactor: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The index of the factor to residualize'),
    ),
  }),
  response: v.object({
    residualizedFactorReturns: v.pipe(
      v.array(v.number()),
      v.description(
        'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
      ),
    ),
  }),
})

export const postPortfolioAnalysisAlphaHandler = defineHandler({
  json: v.union([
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioAlpha: v.pipe(
            v.number(),
            v.description(
              "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
            ),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisBetaHandler = defineHandler({
  json: v.union([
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioBeta: v.pipe(
            v.number(),
            v.description(
              'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
            ),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisConditionalValueAtRiskHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioConditionalValueAtRisk: v.pipe(
            v.number(),
            v.description('The conditional value at risk of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisContributionsReturnHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        assetsGroupsReturnContributions: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description(
              'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
            ),
          ),
        ),
        assetsReturnContributions: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description(
            'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
          ),
        ),
      }),
    ),
  }),
})

export const postPortfolioAnalysisContributionsRiskHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        assetsGroupsRiskContributions: v.optional(
          v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description(
              'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
            ),
          ),
        ),
        assetsRiskContributions: v.pipe(
          v.pipe(v.array(v.number()), v.minLength(1)),
          v.description(
            'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
          ),
        ),
      }),
    ),
  }),
})

export const postPortfolioAnalysisCorrelationSpectrumHandler = defineHandler({
  json: v.union([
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioCorrelationSpectrum: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(-1), v.maxValue(1))), v.minLength(2)),
          v.description('The correlation spectrum of the portfolio'),
        ),
      }),
    ),
  }),
})

export const postPortfolioAnalysisDiversificationRatioHandler = defineHandler({
  json: v.union([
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioDiversificationRatio: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The diversification ratio of the portfolio'),
        ),
      }),
    ),
  }),
})

export const postPortfolioAnalysisDrawdownsHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioDrawdowns: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(1)),
          v.description(
            'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
          ),
        ),
        portfolioWorstDrawdowns: v.pipe(
          v.array(
            v.object({
              drawdownBottom: v.pipe(v.number(), v.integer(), v.minValue(0)),
              drawdownDepth: v.pipe(v.number(), v.minValue(0)),
              drawdownEnd: v.pipe(v.number(), v.integer(), v.minValue(0)),
              drawdownStart: v.pipe(v.number(), v.integer(), v.minValue(0)),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
  }),
})

export const postPortfolioAnalysisEffectiveNumberOfBetsHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioEffectiveNumberOfBets: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The effective number of bets of the portfolio'),
        ),
      }),
    ),
  }),
})

export const postPortfolioAnalysisFactorsExposuresHandler = defineHandler({
  json: v.pipe(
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioAlpha: v.pipe(
            v.number(),
            v.description(
              'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
            ),
          ),
          portfolioBetas: v.pipe(
            v.pipe(v.array(v.number()), v.minLength(1)),
            v.description(
              'The portfolio betas, which correspond to the portfolio factor exposures',
            ),
          ),
          portfolioRSquared: v.pipe(
            v.number(),
            v.description(
              'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
            ),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisMeanVarianceEfficientFrontierHandler = defineHandler({
  json: v.object({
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
      v.description('The number of portfolios to compute on the mean-variance efficient frontier'),
    ),
  }),
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          assetsWeights: v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
            v.description(
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            ),
          ),
          portfolioReturn: v.pipe(
            v.number(),
            v.description('The arithmetic return of the portfolio'),
          ),
          portfolioVolatility: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The volatility of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          assetsWeights: v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
            v.description(
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            ),
          ),
          portfolioReturn: v.pipe(
            v.number(),
            v.description('The arithmetic return of the portfolio'),
          ),
          portfolioVolatility: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The volatility of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisReturnHandler = defineHandler({
  json: v.union([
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioReturn: v.pipe(
            v.number(),
            v.description('The arithmetic return of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisReturnsAverageHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioAverageReturn: v.pipe(
          v.number(),
          v.description('The arithmetic average return of the portfolio'),
        ),
      }),
    ),
  }),
})

export const postPortfolioAnalysisSharpeRatioHandler = defineHandler({
  json: v.union([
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioSharpeRatio: v.pipe(
            v.number(),
            v.description('The Sharpe ratio of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisSharpeRatioBiasAdjustedHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioBiasAdjustedSharpeRatio: v.pipe(
            v.number(),
            v.description('The bias-adjusted Sharpe ratio of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisSharpeRatioConfidenceIntervalHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioSharpeRatioConfidenceInterval: v.pipe(
            v.pipe(v.array(v.number()), v.length(2)),
            v.description(
              'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
            ),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisSharpeRatioProbabilisticHandler = defineHandler({
  json: v.union([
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioProbabilisticSharpeRatio: v.pipe(
            v.number(),
            v.description('The probabilistic Sharpe ratio of the portfolio, in percentage'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthHandler =
  defineHandler({
    json: v.union([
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
        v.check((input) => ['benchmarkSharpeRatio'].every((key) => key in input)),
      ),
    ]),
    response: v.object({
      portfolios: v.pipe(
        v.array(
          v.object({
            portfolioSharpeRatioMinimumTrackRecordLength: v.pipe(
              v.number(),
              v.description(
                'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
              ),
            ),
          }),
        ),
        v.minLength(1),
      ),
    }),
  })

export const postPortfolioAnalysisTrackingErrorHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioTrackingError: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The tracking error of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisUlcerIndexHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioUlcerIndex: v.pipe(v.number(), v.description('The Ulcer Index of the portfolio')),
      }),
    ),
  }),
})

export const postPortfolioAnalysisUlcerPerformanceIndexHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioUlcerPerformanceIndex: v.pipe(
          v.number(),
          v.description('The Ulcer Performance Index of the portfolio'),
        ),
      }),
    ),
  }),
})

export const postPortfolioAnalysisValueAtRiskHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioValueAtRisk: v.pipe(
            v.number(),
            v.description('The value at risk of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioAnalysisVolatilityHandler = defineHandler({
  json: v.union([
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
  response: v.object({
    portfolios: v.pipe(
      v.array(
        v.object({
          portfolioVolatility: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The volatility of the portfolio'),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export const postPortfolioConstructionInvestableHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsPositions: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
      v.description('assetsPositions[i] is the number of shares of the asset i in the portfolio'),
    ),
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioConstructionMimickingHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioConstructionRandomHandler = defineHandler({
  json: v.object({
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
  response: v.object({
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
})

export const postPortfolioOptimizationEqualRiskContributionsHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationEqualSharpeRatioContributionsHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationEqualVolatilityWeightedHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2)),
      v.description('The number of assets'),
    ),
    assetsVolatilities: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
      v.description('assetsVolatilities[i] is the volatility of the asset i'),
    ),
  }),
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationEqualWeightedHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2)),
      v.description('The number of assets'),
    ),
  }),
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationHierarchicalRiskParityHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationHierarchicalRiskParityClusteringBasedHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationInverseVarianceWeightedHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2)),
      v.description('The number of assets'),
    ),
    assetsVariances: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
      v.description('assetsVariances[i] is the variance of the asset i'),
    ),
  }),
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationInverseVolatilityWeightedHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2)),
      v.description('The number of assets'),
    ),
    assetsVolatilities: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
      v.description('assetsVolatilities[i] is the volatility of the asset i'),
    ),
  }),
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMarketCapitalizationWeightedHandler = defineHandler({
  json: v.object({
    assets: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2)),
      v.description('The number of assets'),
    ),
    assetsMarketCapitalizations: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0))), v.minLength(2)),
      v.description('assetsMarketCapitalizations[i] is the market capitalization of the asset i'),
    ),
  }),
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMaximumDecorrelationHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMaximumReturnHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMaximumReturnDiversifiedHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMaximumReturnSubsetResamplingBasedHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMaximumSharpeRatioHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMaximumSharpeRatioDiversifiedHandler = defineHandler({
  json: v.object({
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
          v.description('The relative tolerance over the maximum Sharpe ratio portfolio return'),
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedHandler =
  defineHandler({
    json: v.object({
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
    response: v.object({
      assetsWeights: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
        v.description(
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        ),
      ),
    }),
  })

export const postPortfolioOptimizationMaximumUlcerPerformanceIndexHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMeanVarianceEfficientHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMeanVarianceEfficientDiversifiedHandler = defineHandler({
  json: v.object({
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
        v.description('The relative tolerance over the mean-variance efficient portfolio return'),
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedHandler =
  defineHandler({
    json: v.object({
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
    response: v.object({
      assetsWeights: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
        v.description(
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        ),
      ),
    }),
  })

export const postPortfolioOptimizationMinimumCorrelationHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMinimumUlcerIndexHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMinimumVarianceHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMinimumVarianceDiversifiedHandler = defineHandler({
  json: v.object({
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
          v.description('The relative tolerance over the minimum variance portfolio volatility'),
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioOptimizationMostDiversifiedHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    assetsWeights: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.minLength(2)),
      v.description(
        'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      ),
    ),
  }),
})

export const postPortfolioSimulationRebalancingDriftWeightHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioValues: v.pipe(
          v.array(v.pipe(v.number(), v.minValue(0))),
          v.description('portfolioValues[t] is the value of the portfolio at the time t'),
        ),
      }),
    ),
  }),
})

export const postPortfolioSimulationRebalancingFixedWeightHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioValues: v.pipe(
          v.array(v.pipe(v.number(), v.minValue(0))),
          v.description('portfolioValues[t] is the value of the portfolio at the time t'),
        ),
      }),
    ),
  }),
})

export const postPortfolioSimulationRebalancingRandomWeightHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    portfolios: v.array(
      v.object({
        portfolioValues: v.pipe(
          v.array(v.pipe(v.number(), v.minValue(0))),
          v.description('portfolioValues[t] is the value of the portfolio at the time t'),
        ),
      }),
    ),
  }),
})
