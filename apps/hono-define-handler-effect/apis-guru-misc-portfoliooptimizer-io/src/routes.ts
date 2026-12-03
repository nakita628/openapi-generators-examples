import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ApiKeyAuthSecurityScheme = {
  description:
    'An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n',
  in: 'header',
  name: 'X-API-Key',
  type: 'apiKey',
}

export const postAssetsAnalysisAbsorptionRatioHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsCovarianceMatrixEigenvectors: Schema.optionalKey(
        Schema.Struct({
          eigenvectorsRetained: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsAbsorptionRatio: Schema.Number.annotate({
        description: 'The absorption ratio of the universe of assets',
      }),
    }),
  ),
})

export const postAssetsAnalysisTurbulenceIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'The number of assets',
      }),
      assetsAverageReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
        }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
        }),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsTurbulenceIndex: Schema.Number.annotate({
        description: 'the turbulence index of the universe of assets',
      }),
    }),
  ),
})

export const postAssetsCorrelationMatrixHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            assetReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
              }),
          }),
        ).check(Schema.isMinLength(2)),
      }),
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
    }),
  ),
})

export const postAssetsCorrelationMatrixBoundsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
      assetsGroup: Schema.Array(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2), Schema.isUnique())
        .annotate({
          description: 'assetsGroup[k] is the indexes of the assets belonging to the assets group',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrixLowerBounds: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrixLowerBounds[i][j] is the lower bound of the correlation between the asset i and the asset j',
        }),
      assetsCorrelationMatrixUpperBounds: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrixUpperBounds[i][j] is the upper bound of the correlation between the asset i and the asset j',
        }),
    }),
  ),
})

export const postAssetsCorrelationMatrixDenoisedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
      assetsCorrelationMatrixAspectRatio: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
        description:
          'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
      }),
      denoisingMethod: Schema.Literal('eigenvaluesClipping')
        .pipe(Schema.withDecodingDefault(Effect.succeed('eigenvaluesClipping')))
        .annotate({ description: 'The method used to denoise the asset correlation matrix' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
        }),
    }),
  ),
})

export const postAssetsCorrelationMatrixDistanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
      distanceMetric: Schema.Literals(['euclidean', 'correlationMatrix', 'bures'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('euclidean')))
        .annotate({
          description:
            'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
        }),
      referenceCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrixDistance: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
      ).annotate({ description: 'The computed distance between the two correlation matrices' }),
    }),
  ),
})

export const postAssetsCorrelationMatrixEffectiveRankHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrixEffectiveRank: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({ description: 'The effective rank of the asset correlation matrix' }),
    }),
  ),
})

export const postAssetsCorrelationMatrixInformativenessHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
      distanceMetric: Schema.Literals(['euclidean', 'correlationMatrix', 'bures'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('euclidean')))
        .annotate({
          description:
            'The distance metric to use to compute the informativeness of the asset correlation matrix',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrixInformativeness: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
      ).annotate({ description: 'The informativeness of the asset correlation matrix' }),
    }),
  ),
})

export const postAssetsCorrelationMatrixNearestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsApproximateCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
        }),
      assetsFixedCorrelations: Schema.optionalKey(
        Schema.Array(
          Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(2, 2)),
        ).annotate({
          description:
            'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
    }),
  ),
})

export const postAssetsCorrelationMatrixRandomHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
    }),
  ),
})

export const postAssetsCorrelationMatrixShrinkageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
        assetsCorrelationMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        shrinkageFactor: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ).annotate({ description: 'The shrinkage factor' }),
        targetEquicorrelationMatrix: Schema.Literals([
          'minimumEquicorrelationMatrix',
          'zeroEquicorrelationMatrix',
          'maximumEquicorrelationMatrix',
        ]).annotate({ description: 'The shrinkage target correlation matrix' }),
      }),
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
        assetsCorrelationMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        shrinkageFactor: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ),
        targetCorrelationMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'targetCorrelationMatrix[i][j] is the target correlation between the asset i and the asset j',
          }),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
    }),
  ),
})

export const postAssetsCorrelationMatrixTheoryImpliedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetHierarchicalClassification: Schema.Array(
            Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(4))
            .annotate({
              description:
                'assetHierarchicalClassification[i] is the i+1-th level of the hierarchical classification of the asset, from the most generic classification to the most specific classification; all the assetHierarchicalClassification arrays must have the same length',
            }),
        }),
      ).check(Schema.isMinLength(2)),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
      clusteringMethod: Schema.Literals([
        'singleLinkage',
        'averageLinkage',
        'completeLinkage',
        'wardLinkage',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('averageLinkage')))
        .annotate({ description: 'The hierarchical clustering method to use' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
    }),
  ),
})

export const postAssetsCorrelationMatrixValidationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.Literals([
        'valid correlation matrix',
        'invalid correlation matrix - non symmetric matrix',
        'invalid correlation matrix - non positive diagonal elements',
        'invalid correlation matrix - non positive semi-definite matrix',
      ]).annotate({ description: 'Indicates whether the matrix is a valid correlation matrix' }),
    }),
  ),
})

export const postAssetsCovarianceMatrixHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            assetReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
              }),
          }),
        ).check(Schema.isMinLength(2)),
      }),
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCorrelationMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        assetsVariances: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
          .check(Schema.isMinLength(2))
          .annotate({ description: 'assetsVariances[i] is the variance of the asset i' }),
      }),
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCorrelationMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
          .check(Schema.isMinLength(2))
          .annotate({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
    }),
  ),
})

export const postAssetsCovarianceMatrixEffectiveRankHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCovarianceMatrixEffectiveRank: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({ description: 'The effective rank of the asset covariance matrix' }),
    }),
  ),
})

export const postAssetsCovarianceMatrixExponentiallyWeightedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
            }),
        }),
      ).check(Schema.isMinLength(2)),
      decayFactor: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(0.94)))
        .annotate({ description: 'The exponential decay factor' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
        }),
    }),
  ),
})

export const postAssetsCovarianceMatrixValidationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.Literals([
        'valid covariance matrix',
        'invalid covariance matrix - non symmetric matrix',
        'invalid covariance matrix - non positive diagonal elements',
        'invalid covariance matrix - non positive semi-definite matrix',
      ]).annotate({ description: 'Indicates whether the matrix is a valid covariance matrix' }),
    }),
  ),
})

export const postAssetsKurtosisHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(4))
            .annotate({ description: 'assetReturns[t] is the return of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetKurtosis: Schema.Number.annotate({ description: 'The kurtosis of the asset' }),
        }),
      ),
    }),
  ),
})

export const postAssetsPricesAdjustedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetDividends: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                  description: 'The dividend amount distributed by the asset at the date t',
                }),
                date: Schema.String.annotate({
                  description:
                    'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                }),
              }),
            ).annotate({
              description:
                'assetDividends[t] contains dividend information for the asset at the date t',
            }),
          ),
          assetPrices: Schema.Array(
            Schema.Struct({
              close: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                description: 'The unadjusted close price of the asset at the date t',
              }),
              date: Schema.String.annotate({
                description: 'The date corresponding to the date t in format YYYY-MM-DD',
              }),
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'assetPrices[t] contains price information for the asset at the date t',
            }),
          assetSplits: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date: Schema.String.annotate({
                  description:
                    'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                }),
                factor: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                  description: 'The split factor of the asset at the date t',
                }),
              }),
            ).annotate({
              description: 'assetSplits[t] contains split information for the asset at the date t',
            }),
          ),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetAdjustedPrices: Schema.Array(
            Schema.Struct({
              date: Schema.String.annotate({
                description: 'The date corresponding to the date t in format YYYY-MM-DD',
              }),
              dividendAdjustedClose: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                  description:
                    'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                }),
              ),
              fullyAdjustedClose: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                description:
                  'The dividend(s) and split(s) adjusted close price of the asset at the date t',
              }),
              splitAdjustedClose: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                  description:
                    'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                }),
              ),
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
            }),
        }),
      ),
    }),
  ),
})

export const postAssetsPricesAdjustedForwardHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetDividends: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                  description: 'The dividend amount distributed by the asset at the date t',
                }),
                date: Schema.String.annotate({
                  description:
                    'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                }),
              }),
            ).annotate({
              description:
                'assetDividends[t] contains dividend information for the asset at the date t',
            }),
          ),
          assetPrices: Schema.Array(
            Schema.Struct({
              close: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                description: 'The unadjusted close price of the asset at the date t',
              }),
              date: Schema.String.annotate({
                description: 'The date corresponding to the date t in format YYYY-MM-DD',
              }),
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'assetPrices[t] contains price information for the asset at the date t',
            }),
          assetSplits: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date: Schema.String.annotate({
                  description:
                    'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                }),
                factor: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                  description: 'The split factor of the asset at the date t',
                }),
              }),
            ).annotate({
              description: 'assetSplits[t] contains split information for the asset at the date t',
            }),
          ),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetAdjustedPrices: Schema.Array(
            Schema.Struct({
              date: Schema.String.annotate({
                description: 'The date corresponding to the date t in format YYYY-MM-DD',
              }),
              dividendAdjustedClose: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                  description:
                    'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                }),
              ),
              fullyAdjustedClose: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                description:
                  'The dividend(s) and split(s) adjusted close price of the asset at the date t',
              }),
              splitAdjustedClose: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                  description:
                    'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                }),
              ),
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
            }),
        }),
      ),
    }),
  ),
})

export const postAssetsReturnsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetPrices[t] is the price of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetReturns: Schema.Array(Schema.Number).annotate({
            description:
              'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
          }),
        }),
      ),
    }),
  ),
})

export const postAssetsReturnsAverageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'assetReturns[t] is the return of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetAverageReturn: Schema.Number.annotate({
            description: 'The arithmetic average return of the asset',
          }),
        }),
      ),
    }),
  ),
})

export const postAssetsReturnsSimulationBootstrapHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
            }),
        }),
      ).check(Schema.isMinLength(2)),
      bootstrapAverageBlockLength: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
          description:
            "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
        }),
      ),
      bootstrapBlockLength: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description:
            "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
        }),
      ),
      bootstrapMethod: Schema.Literals(['iid', 'circularBlock', 'stationaryBlock'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('stationaryBlock')))
        .annotate({ description: 'The bootstrap method to use' }),
      simulations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
        .annotate({ description: 'The number of simulations to perform' }),
      simulationsLength: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description:
            'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      simulations: Schema.Array(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number).annotate({
                description:
                  'assetReturns[t] is the simulated return of the i-th asset for the t-th time period, in percentage',
              }),
            }),
          ).annotate({ description: 'assets[i] is the data for the i-th asset' }),
        }),
      ),
    }),
  ),
})

export const postAssetsSkewnessHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(3))
            .annotate({ description: 'assetReturns[t] is the return of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetSkewness: Schema.Number.annotate({ description: 'The skewness of the asset' }),
        }),
      ),
    }),
  ),
})

export const postAssetsVarianceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            assetReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description: 'assetReturns[t] is the return of the asset at the time t',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      }),
      Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            assetVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The asset volatility',
            }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetVariance: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The variance of the asset',
          }),
        }),
      ),
    }),
  ),
})

export const postAssetsVolatilityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            assetReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description: 'assetReturns[t] is the return of the asset at the time t',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      }),
      Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            assetVariance: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The asset variance',
            }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The volatility of the asset',
          }),
        }),
      ),
    }),
  ),
})

export const postFactorsResidualizationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      factors: Schema.Array(
        Schema.Struct({
          factorReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
            }),
        }),
      ).check(Schema.isMinLength(2)),
      residualizedFactor: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
      ).annotate({ description: 'The index of the factor to residualize' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      residualizedFactorReturns: Schema.Array(Schema.Number).annotate({
        description:
          'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
      }),
    }),
  ),
})

export const postPortfolioAnalysisAlphaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        benchmarkReturns: Schema.Array(Schema.Number)
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        riskFreeRate: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The risk free rate, assumed to be constant for any time t',
          }),
        ),
      }),
      Schema.Struct({
        benchmarkReturns: Schema.Array(Schema.Number)
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        riskFreeReturns: Schema.optionalKey(
          Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
            }),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioAlpha: Schema.Number.annotate({
            description:
              "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisBetaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        benchmarkReturns: Schema.Array(Schema.Number)
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        riskFreeRate: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The risk free rate, assumed to be constant for any time t',
          }),
        ),
      }),
      Schema.Struct({
        benchmarkReturns: Schema.Array(Schema.Number)
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
          }),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        riskFreeReturns: Schema.optionalKey(
          Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
            }),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioBeta: Schema.Number.annotate({
            description:
              'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisConditionalValueAtRiskHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      alpha: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1)).annotate({
        description: 'The conditional value at risk level',
      }),
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioConditionalValueAtRisk: Schema.Number.annotate({
            description: 'The conditional value at risk of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisContributionsReturnHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'The number of assets',
      }),
      assetsGroups: Schema.optionalKey(
        Schema.Array(
          Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
            .check(Schema.isMinLength(2), Schema.isUnique())
            .annotate({
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
            }),
        ).check(Schema.isMinLength(1)),
      ),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      portfolios: Schema.Array(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          assetsGroupsReturnContributions: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
              }),
          ),
          assetsReturnContributions: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
            }),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisContributionsRiskHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsGroups: Schema.optionalKey(
        Schema.Array(
          Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
            .check(Schema.isMinLength(2), Schema.isUnique())
            .annotate({
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
            }),
        ).check(Schema.isMinLength(1)),
      ),
      portfolios: Schema.Array(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          assetsGroupsRiskContributions: Schema.optionalKey(
            Schema.Array(Schema.Number)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
              }),
          ),
          assetsRiskContributions: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
            }),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisCorrelationSpectrumHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        portfolios: Schema.Array(
          Schema.Struct({
            assetsWeights: Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
      Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioCorrelationSpectrum: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({ description: 'The correlation spectrum of the portfolio' }),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisDiversificationRatioHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        portfolios: Schema.Array(
          Schema.Struct({
            assetsWeights: Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
      Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioDiversificationRatio: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({ description: 'The diversification ratio of the portfolio' }),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisDrawdownsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0))).annotate({
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioDrawdowns: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
            }),
          portfolioWorstDrawdowns: Schema.Array(
            Schema.Struct({
              drawdownBottom: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              drawdownDepth: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              drawdownEnd: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              drawdownStart: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisEffectiveNumberOfBetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      factorsExtractionMethod: Schema.Literals([
        'principalComponentAnalysis',
        'exactMinimumLinearTorsion',
        'approximateMinimumLinearTorsion',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('exactMinimumLinearTorsion')))
        .annotate({
          description:
            'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
        }),
      portfolios: Schema.Array(
        Schema.Struct({
          assetsWeights: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioEffectiveNumberOfBets: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({ description: 'The effective number of bets of the portfolio' }),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisFactorsExposuresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        factors: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              factorReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        ),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioReturns: Schema.Array(Schema.Number)
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['factorReturns'].every((key) => key in input))),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioAlpha: Schema.Number.annotate({
            description:
              'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
          }),
          portfolioBetas: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The portfolio betas, which correspond to the portfolio factor exposures',
            }),
          portfolioRSquared: Schema.Number.annotate({
            description:
              'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisMeanVarianceEfficientFrontierHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2))
        .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
        .annotate({
          description:
            'The number of portfolios to compute on the mean-variance efficient frontier',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          portfolioReturn: Schema.Number.annotate({
            description: 'The arithmetic return of the portfolio',
          }),
          portfolioVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The volatility of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2))
        .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
        .annotate({
          description:
            'The number of portfolios to compute on the mean-variance minimum variance frontier',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          portfolioReturn: Schema.Number.annotate({
            description: 'The arithmetic return of the portfolio',
          }),
          portfolioVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The volatility of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisReturnHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description: 'The number of assets',
        }),
        assetsReturns: Schema.Array(Schema.Number)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        portfolios: Schema.Array(
          Schema.Struct({
            assetsWeights: Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
      Schema.Struct({
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(2))
              .annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioReturn: Schema.Number.annotate({
            description: 'The arithmetic return of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisReturnsAverageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0))).annotate({
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioAverageReturn: Schema.Number.annotate({
            description: 'The arithmetic average return of the portfolio',
          }),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisSharpeRatioHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: Schema.Array(Schema.Number)
          .check(Schema.isMinLength(2))
          .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        portfolios: Schema.Array(
          Schema.Struct({
            assetsWeights: Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
      }),
      Schema.Struct({
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(2))
              .annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioSharpeRatio: Schema.Number.annotate({
            description: 'The Sharpe ratio of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisSharpeRatioBiasAdjustedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(4))
            .annotate({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      ).check(Schema.isMinLength(1)),
      riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioBiasAdjustedSharpeRatio: Schema.Number.annotate({
            description: 'The bias-adjusted Sharpe ratio of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisSharpeRatioConfidenceIntervalHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidenceIntervalType: Schema.Literals(['twoSided', 'lowerOneSided', 'upperOneSided'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('twoSided')))
        .annotate({ description: 'The type of confidence interval to build' }),
      confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
        .annotate({
          description: 'The confidence level of the confidence interval to build, in percentage',
        }),
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(4))
            .annotate({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      ).check(Schema.isMinLength(1)),
      riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioSharpeRatioConfidenceInterval: Schema.Array(Schema.Number)
            .check(Schema.isBetweenLength(2, 2))
            .annotate({
              description:
                'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisSharpeRatioProbabilisticHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        benchmarkSharpeRatio: Schema.Number.annotate({
          description:
            'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
        }),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(4))
              .annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
      }),
      Schema.Struct({
        benchmarkValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
          .check(Schema.isMinLength(4))
          .annotate({
            description:
              'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
          }),
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(4))
              .annotate({
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
              }),
          }),
        ).check(Schema.isMinLength(1)),
        riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioProbabilisticSharpeRatio: Schema.Number.annotate({
            description: 'The probabilistic Sharpe ratio of the portfolio, in percentage',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthHandler =
  defineHandler({
    json: Schema.toStandardSchemaV1(
      Schema.Union([
        Schema.Struct({
          benchmarkSharpeRatio: Schema.Number.annotate({
            description:
              'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
          }),
          confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
            .annotate({
              description: 'The confidence level of the minimum track record length, in percentage',
            }),
          portfolios: Schema.Array(
            Schema.Struct({
              portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(4))
                .annotate({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
          riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        }),
        Schema.StructWithRest(
          Schema.Struct({
            benchmarkValues: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(4))
                .annotate({
                  description:
                    'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
                }),
            ),
            confidenceLevel: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1))
              .pipe(Schema.withDecodingDefault(Effect.succeed(0.95)))
              .annotate({
                description:
                  'The confidence level of the minimum track record length, in percentage',
              }),
            portfolios: Schema.Array(
              Schema.Struct({
                portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                  .check(Schema.isMinLength(4))
                  .annotate({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            ).check(Schema.isMinLength(1)),
            riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => ['benchmarkSharpeRatio'].every((key) => key in input)),
        ),
      ]),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioSharpeRatioMinimumTrackRecordLength: Schema.Number.annotate({
              description:
                'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
            }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
    ),
  })

export const postPortfolioAnalysisTrackingErrorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      benchmarkReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
        }),
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioTrackingError: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The tracking error of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisUlcerIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      ).check(Schema.isMinLength(1)),
      riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioUlcerIndex: Schema.Number.annotate({
            description: 'The Ulcer Index of the portfolio',
          }),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisUlcerPerformanceIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      ).check(Schema.isMinLength(1)),
      riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioUlcerPerformanceIndex: Schema.Number.annotate({
            description: 'The Ulcer Performance Index of the portfolio',
          }),
        }),
      ),
    }),
  ),
})

export const postPortfolioAnalysisValueAtRiskHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      alpha: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThan(1)).annotate({
        description: 'The value at risk level',
      }),
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValueAtRisk: Schema.Number.annotate({
            description: 'The value at risk of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioAnalysisVolatilityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        portfolios: Schema.Array(
          Schema.Struct({
            assetsWeights: Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            )
              .check(Schema.isMinLength(2))
              .annotate({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
      Schema.Struct({
        portfolios: Schema.Array(
          Schema.Struct({
            portfolioValues: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
              .check(Schema.isMinLength(2))
              .annotate({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        ).check(Schema.isMinLength(1)),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The volatility of the portfolio',
          }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioConstructionInvestableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsGroups: Schema.optionalKey(
        Schema.Array(
          Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
            .check(Schema.isMinLength(2), Schema.isUnique())
            .annotate({
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
            }),
        ).check(Schema.isMinLength(1)),
      ),
      assetsGroupsWeights: Schema.optionalKey(
        Schema.Array(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        )
          .check(Schema.isMinLength(1))
          .annotate({
            description:
              'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
          }),
      ),
      assetsMinimumNotionalValues: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).pipe(
          Schema.withDecodingDefault(Effect.succeed(0)),
        ),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
        }),
      assetsMinimumPositions: Schema.Array(
        Schema.Number.check(Schema.isGreaterThan(0)).pipe(
          Schema.withDecodingDefault(Effect.succeed(1)),
        ),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
        }),
      assetsPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
        .check(Schema.isMinLength(2))
        .annotate({ description: 'assetsPrices[i] is the price of the asset i' }),
      assetsSizeLots: Schema.Array(
        Schema.Number.check(Schema.isGreaterThan(0)).pipe(
          Schema.withDecodingDefault(Effect.succeed(1)),
        ),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
        }),
      assetsWeights: Schema.optionalKey(
        Schema.Array(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
          }),
      ),
      maximumAssetsGroupsWeights: Schema.optionalKey(
        Schema.Array(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        )
          .check(Schema.isMinLength(1))
          .annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
          }),
      ),
      portfolioValue: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
        description: 'The monetary value of the portfolio',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsPositions: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
        .check(Schema.isMinLength(2))
        .annotate({
          description: 'assetsPositions[i] is the number of shares of the asset i in the portfolio',
        }),
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioConstructionMimickingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetReturns: Schema.Array(Schema.Number)
            .check(Schema.isMinLength(2))
            .annotate({
              description:
                'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
            }),
        }),
      ).check(Schema.isMinLength(2)),
      benchmarkReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
        }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioConstructionRandomHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'The number of assets',
      }),
      constraints: Schema.Struct({
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
        .annotate({ description: 'The number of portfolios to construct' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
})

export const postPortfolioOptimizationEqualRiskContributionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      constraints: Schema.optionalKey(
        Schema.Struct({
          maximumAssetsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          minimumAssetsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationEqualSharpeRatioContributionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(2))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationEqualVolatilityWeightedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
        .check(Schema.isMinLength(2))
        .annotate({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationEqualWeightedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationHierarchicalRiskParityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      clusteringMethod: Schema.Literals([
        'singleLinkage',
        'averageLinkage',
        'completeLinkage',
        'wardLinkage',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('singleLinkage')))
        .annotate({ description: 'The hierarchical clustering method to use' }),
      clusteringOrdering: Schema.Literals(['r-hclust', 'optimal'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('r-hclust')))
        .annotate({
          description: 'The order to impose on the hierarchical clustering tree leaves',
        }),
      constraints: Schema.Struct({
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationHierarchicalRiskParityClusteringBasedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      acrossClusterAllocationMethod: Schema.Literals([
        'equalWeighting',
        'inverseVolatility',
        'inverseVariance',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('equalWeighting')))
        .annotate({ description: 'The allocation method to use across clusters' }),
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      clusteringMethod: Schema.Literals([
        'singleLinkage',
        'averageLinkage',
        'completeLinkage',
        'wardLinkage',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('wardLinkage')))
        .annotate({ description: 'The hierarchical clustering method to use' }),
      clusteringOrdering: Schema.Literals(['r-hclust', 'optimal'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('r-hclust')))
        .annotate({
          description: 'The order to impose on the hierarchical clustering tree leaves',
        }),
      clusters: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description:
            'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
        }),
      ),
      constraints: Schema.Struct({
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      withinClusterAllocationMethod: Schema.Literals([
        'equalWeighting',
        'inverseVolatility',
        'inverseVariance',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('equalWeighting')))
        .annotate({ description: 'The allocation method to use within clusters' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationInverseVarianceWeightedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsVariances: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
        .check(Schema.isMinLength(2))
        .annotate({ description: 'assetsVariances[i] is the variance of the asset i' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationInverseVolatilityWeightedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
        .check(Schema.isMinLength(2))
        .annotate({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMarketCapitalizationWeightedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsMarketCapitalizations: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description: 'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMaximumDecorrelationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
        }),
      assetsReturns: Schema.optionalKey(
        Schema.Array(Schema.Number)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      ),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMaximumReturnHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.optionalKey(
        Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      ),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMaximumReturnDiversifiedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.optionalKey(
        Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      ),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
          .annotate({
            description: 'The relative tolerance over the maximum return portfolio return',
          }),
        deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
          .annotate({
            description:
              'The relative tolerance over the maximum return portfolio volatility, if applicable',
          }),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMaximumReturnSubsetResamplingBasedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.optionalKey(
        Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      ),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
        .annotate({
          description:
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        }),
      subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
        .annotate({ description: 'The method to aggregate the subset portfolios' }),
      subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
        .annotate({ description: 'The method to enumerate the subset portfolios' }),
      subsetSize: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description:
            'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMaximumSharpeRatioHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMaximumSharpeRatioDiversifiedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
          .annotate({
            description: 'The relative tolerance over the maximum Sharpe ratio portfolio return',
          }),
        deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
          .annotate({
            description:
              'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
          }),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedHandler =
  defineHandler({
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: Schema.Array(Schema.Number)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: Schema.Struct({
          assetsGroups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                .check(Schema.isMinLength(2), Schema.isUnique())
                .annotate({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
            ).check(Schema.isMinLength(1)),
          ),
          assetsGroupsMatrix: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
          ),
          maximumAssetsGroupsWeights: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            }),
          ),
          maximumAssetsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          maximumPortfolioExposure: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            }),
          minimumAssetsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          minimumPortfolioExposure: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            }),
        }),
        riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
        subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
          .annotate({
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          }),
        subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
          .annotate({ description: 'The method to aggregate the subset portfolios' }),
        subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
          .annotate({ description: 'The method to enumerate the subset portfolios' }),
        subsetSize: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        assetsWeights: Schema.Array(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    ),
  })

export const postPortfolioOptimizationMaximumUlcerPerformanceIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetPrices[t] is the price of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      riskFreeRate: Schema.Number.annotate({ description: 'The risk free rate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMeanVarianceEfficientHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
        portfolioReturn: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
          }),
        ),
        portfolioVolatility: Schema.optionalKey(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
          }),
        ),
        riskTolerance: Schema.optionalKey(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
          }),
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMeanVarianceEfficientDiversifiedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.Array(Schema.Number)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
          .annotate({
            description: 'The relative tolerance over the mean-variance efficient portfolio return',
          }),
        deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
          .annotate({
            description:
              'The relative tolerance over the mean-variance efficient portfolio volatility',
          }),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
        portfolioReturn: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
          }),
        ),
        portfolioVolatility: Schema.optionalKey(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
          }),
        ),
        riskTolerance: Schema.optionalKey(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
          }),
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedHandler =
  defineHandler({
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description: 'The number of assets',
        }),
        assetsCovarianceMatrix: Schema.Array(
          Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsReturns: Schema.Array(Schema.Number)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
        constraints: Schema.Struct({
          assetsGroups: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
                .check(Schema.isMinLength(2), Schema.isUnique())
                .annotate({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
            ).check(Schema.isMinLength(1)),
          ),
          assetsGroupsMatrix: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
              }),
          ),
          maximumAssetsGroupsWeights: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            }),
          ),
          maximumAssetsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          maximumPortfolioExposure: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            }),
          minimumAssetsWeights: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            }),
          ),
          minimumPortfolioExposure: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            }),
          portfolioReturn: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
            }),
          ),
          portfolioVolatility: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
            }),
          ),
          riskTolerance: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
            }),
          ),
        }),
        subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
          .annotate({
            description:
              'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
          }),
        subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
          .annotate({ description: 'The method to aggregate the subset portfolios' }),
        subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
          .annotate({ description: 'The method to enumerate the subset portfolios' }),
        subsetSize: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description:
              'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        assetsWeights: Schema.Array(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        )
          .check(Schema.isMinLength(2))
          .annotate({
            description:
              'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
          }),
      }),
    ),
  })

export const postPortfolioOptimizationMinimumCorrelationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
      assetsCorrelationMatrix: Schema.Array(
        Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
        }),
      assetsVolatilities: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMinimumUlcerIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetPrices[t] is the price of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMinimumVarianceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.optionalKey(
        Schema.Array(Schema.Number)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      ),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMinimumVarianceDiversifiedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.optionalKey(
        Schema.Array(Schema.Number)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      ),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        deltaReturn: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
          .annotate({
            description:
              'The relative tolerance over the minimum variance portfolio return, if applicable',
          }),
        deltaVolatility: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
          .annotate({
            description: 'The relative tolerance over the minimum variance portfolio volatility',
          }),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: Schema.optionalKey(
        Schema.Array(Schema.Number)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      ),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
      subsetPortfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(128)))
        .annotate({
          description:
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        }),
      subsetPortfoliosAggregationMethod: Schema.Literals(['average', 'median'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('average')))
        .annotate({ description: 'The method to aggregate the subset portfolios' }),
      subsetPortfoliosEnumerationMethod: Schema.Literals(['complete', 'randomSampling'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('randomSampling')))
        .annotate({ description: 'The method to enumerate the subset portfolios' }),
      subsetSize: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
          description:
            'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioOptimizationMostDiversifiedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
        description: 'The number of assets',
      }),
      assetsCovarianceMatrix: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      constraints: Schema.Struct({
        assetsGroups: Schema.optionalKey(
          Schema.Array(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
              .check(Schema.isMinLength(2), Schema.isUnique())
              .annotate({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          ).check(Schema.isMinLength(1)),
        ),
        assetsGroupsMatrix: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2)))
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            }),
        ),
        maximumAssetsGroupsWeights: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          }),
        ),
        maximumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        maximumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          }),
        minimumAssetsWeights: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ).annotate({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          }),
        ),
        minimumPortfolioExposure: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetsWeights: Schema.Array(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
      )
        .check(Schema.isMinLength(2))
        .annotate({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  ),
})

export const postPortfolioSimulationRebalancingDriftWeightHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetPrices[t] is the price of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
      portfolios: Schema.Array(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
      ),
    }),
  ),
})

export const postPortfolioSimulationRebalancingFixedWeightHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetPrices[t] is the price of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
      portfolios: Schema.Array(
        Schema.Struct({
          assetsWeights: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      ).check(Schema.isMinLength(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
      ),
    }),
  ),
})

export const postPortfolioSimulationRebalancingRandomWeightHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assets: Schema.Array(
        Schema.Struct({
          assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'assetPrices[t] is the price of the asset at the time t' }),
        }),
      ).check(Schema.isMinLength(1)),
      portfolios: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
        .annotate({ description: 'The number of portfolios to simulate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolios: Schema.Array(
        Schema.Struct({
          portfolioValues: Schema.Array(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description: 'portfolioValues[t] is the value of the portfolio at the time t',
          }),
        }),
      ),
    }),
  ),
})
