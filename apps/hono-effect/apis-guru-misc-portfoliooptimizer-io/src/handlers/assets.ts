import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const assetsHandler = new Hono()
  .post(
    '/assets/analysis/absorption-ratio',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/analysis/turbulence-index',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
          assetsCovarianceMatrix: Schema.Array(
            Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
          )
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/bounds',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
              description:
                'assetsGroup[k] is the indexes of the assets belonging to the assets group',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/denoised',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
          assetsCorrelationMatrixAspectRatio: Schema.Number.check(Schema.isGreaterThan(0)).annotate(
            {
              description:
                'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
            },
          ),
          denoisingMethod: Schema.Literal('eigenvaluesClipping')
            .pipe(Schema.withDecodingDefault(Effect.succeed('eigenvaluesClipping')))
            .annotate({ description: 'The method used to denoise the asset correlation matrix' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/distance',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/effective-rank',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/informativeness',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/nearest',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/random',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)).annotate({
            description: 'The number of assets',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/shrinkage',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/theory-implied',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/validation',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/effective-rank',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/exponentially-weighted',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/validation',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/kurtosis',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(4))
                .annotate({
                  description: 'assetReturns[t] is the return of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/prices/adjusted',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
                  description:
                    'assetPrices[t] contains price information for the asset at the date t',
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
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                }),
              ),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/prices/adjusted/forward',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
                  description:
                    'assetPrices[t] contains price information for the asset at the date t',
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
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                }),
              ),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetPrices: Schema.Array(Schema.Number.check(Schema.isGreaterThan(0)))
                .check(Schema.isMinLength(2))
                .annotate({
                  description: 'assetPrices[t] is the price of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns/average',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(1))
                .annotate({
                  description: 'assetReturns[t] is the return of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns/simulation/bootstrap',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/skewness',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              assetReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(3))
                .annotate({
                  description: 'assetReturns[t] is the return of the asset at the time t',
                }),
            }),
          ).check(Schema.isMinLength(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/variance',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/volatility',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
