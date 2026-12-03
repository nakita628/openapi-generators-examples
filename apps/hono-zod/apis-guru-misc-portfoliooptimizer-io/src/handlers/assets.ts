import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const assetsHandler = new Hono()
  .post(
    '/assets/analysis/absorption-ratio',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(1).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
        assetsCovarianceMatrixEigenvectors: z
          .object({
            eigenvectorsRetained: z
              .int()
              .min(1)
              .meta({
                description:
                  'The number of eigenvectors to retain in the numerator of the absorption ratio, which must be lower than the number of assets; defaults to [1/5-th] the number of assets',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/analysis/turbulence-index',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(1).meta({ description: 'The number of assets' }),
        assetsAverageReturns: z
          .array(z.number())
          .min(2)
          .meta({
            description:
              'assetsAverageReturns[i] is the average return of asset i over an historical reference period',
          }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period',
          }),
        assetsReturns: z
          .array(z.number())
          .min(2)
          .meta({
            description:
              'assetsReturns[i] is the return of asset i over a period different from the historical reference period',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix',
    sValidator(
      'json',
      z.xor([
        z.object({
          assets: z
            .array(
              z.object({
                assetReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description:
                      'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                  }),
              }),
            )
            .min(2),
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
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
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        assetsGroup: z
          .array(z.int().min(1))
          .min(2)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'assetsGroup[k] is the indexes of the assets belonging to the assets group',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/denoised',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        assetsCorrelationMatrixAspectRatio: z
          .number()
          .positive()
          .meta({
            description:
              'The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix',
          }),
        denoisingMethod: z
          .literal('eigenvaluesClipping')
          .default('eigenvaluesClipping')
          .meta({ description: 'The method used to denoise the asset correlation matrix' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/distance',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        distanceMetric: z
          .enum(['euclidean', 'correlationMatrix', 'bures'])
          .default('euclidean')
          .meta({
            description:
              'The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix',
          })
          .exactOptional(),
        referenceCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/effective-rank',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/informativeness',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        distanceMetric: z
          .enum(['euclidean', 'correlationMatrix', 'bures'])
          .default('euclidean')
          .meta({
            description:
              'The distance metric to use to compute the informativeness of the asset correlation matrix',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/nearest',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsApproximateCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j',
          }),
        assetsFixedCorrelations: z
          .array(z.array(z.int()).length(2))
          .meta({
            description:
              'assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/random',
    sValidator(
      'json',
      z.object({ assets: z.int().min(2).meta({ description: 'The number of assets' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/shrinkage',
    sValidator(
      'json',
      z.xor([
        z.object({
          assets: z.int().min(2),
          assetsCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          shrinkageFactor: z.number().min(0).max(1).meta({ description: 'The shrinkage factor' }),
          targetEquicorrelationMatrix: z
            .enum([
              'minimumEquicorrelationMatrix',
              'zeroEquicorrelationMatrix',
              'maximumEquicorrelationMatrix',
            ])
            .meta({ description: 'The shrinkage target correlation matrix' }),
        }),
        z.object({
          assets: z.int().min(2),
          assetsCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          shrinkageFactor: z.number().min(0).max(1),
          targetCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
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
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetHierarchicalClassification: z
                .array(z.xor([z.string(), z.int()]))
                .min(1)
                .max(4)
                .meta({
                  description:
                    'assetHierarchicalClassification[i] is the i+1-th level of the hierarchical classification of the asset, from the most generic classification to the most specific classification; all the assetHierarchicalClassification arrays must have the same length',
                }),
            }),
          )
          .min(2),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
        clusteringMethod: z
          .enum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'])
          .default('averageLinkage')
          .meta({ description: 'The hierarchical clustering method to use' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/correlation/matrix/validation',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCorrelationMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix',
    sValidator(
      'json',
      z.xor([
        z.object({
          assets: z
            .array(
              z.object({
                assetReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description:
                      'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                  }),
              }),
            )
            .min(2),
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          assetsVariances: z
            .array(z.number().min(0))
            .min(2)
            .meta({ description: 'assetsVariances[i] is the variance of the asset i' }),
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCorrelationMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
            }),
          assetsVolatilities: z
            .array(z.number().min(0))
            .min(2)
            .meta({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/effective-rank',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/exponentially-weighted',
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(2)
                .meta({
                  description:
                    'assetReturns[t] is the return of the asset at the time t; all the assetReturns arrays must have the same length',
                }),
            }),
          )
          .min(2),
        decayFactor: z
          .number()
          .positive()
          .lt(1)
          .default(0.94)
          .meta({ description: 'The exponential decay factor' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/covariance/matrix/validation',
    sValidator(
      'json',
      z.object({
        assets: z.int().min(2).meta({ description: 'The number of assets' }),
        assetsCovarianceMatrix: z
          .array(z.array(z.number()).min(2))
          .min(2)
          .meta({
            description:
              'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/kurtosis',
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(4)
                .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
            }),
          )
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/prices/adjusted',
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetDividends: z
                .array(
                  z.object({
                    amount: z
                      .number()
                      .positive()
                      .meta({
                        description: 'The dividend amount distributed by the asset at the date t',
                      }),
                    date: z
                      .string()
                      .meta({
                        description:
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                      }),
                  }),
                )
                .meta({
                  description:
                    'assetDividends[t] contains dividend information for the asset at the date t',
                })
                .exactOptional(),
              assetPrices: z
                .array(
                  z.object({
                    close: z
                      .number()
                      .positive()
                      .meta({
                        description: 'The unadjusted close price of the asset at the date t',
                      }),
                    date: z
                      .string()
                      .meta({
                        description: 'The date corresponding to the date t in format YYYY-MM-DD',
                      }),
                  }),
                )
                .min(1)
                .meta({
                  description:
                    'assetPrices[t] contains price information for the asset at the date t',
                }),
              assetSplits: z
                .array(
                  z.object({
                    date: z
                      .string()
                      .meta({
                        description:
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                      }),
                    factor: z
                      .number()
                      .positive()
                      .meta({ description: 'The split factor of the asset at the date t' }),
                  }),
                )
                .meta({
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                })
                .exactOptional(),
            }),
          )
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/prices/adjusted/forward',
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetDividends: z
                .array(
                  z.object({
                    amount: z
                      .number()
                      .positive()
                      .meta({
                        description: 'The dividend amount distributed by the asset at the date t',
                      }),
                    date: z
                      .string()
                      .meta({
                        description:
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                      }),
                  }),
                )
                .meta({
                  description:
                    'assetDividends[t] contains dividend information for the asset at the date t',
                })
                .exactOptional(),
              assetPrices: z
                .array(
                  z.object({
                    close: z
                      .number()
                      .positive()
                      .meta({
                        description: 'The unadjusted close price of the asset at the date t',
                      }),
                    date: z
                      .string()
                      .meta({
                        description: 'The date corresponding to the date t in format YYYY-MM-DD',
                      }),
                  }),
                )
                .min(1)
                .meta({
                  description:
                    'assetPrices[t] contains price information for the asset at the date t',
                }),
              assetSplits: z
                .array(
                  z.object({
                    date: z
                      .string()
                      .meta({
                        description:
                          'The date corresponding to the date t in format YYYY-MM-DD, which is usually the ex-distribution date',
                      }),
                    factor: z
                      .number()
                      .positive()
                      .meta({ description: 'The split factor of the asset at the date t' }),
                  }),
                )
                .meta({
                  description:
                    'assetSplits[t] contains split information for the asset at the date t',
                })
                .exactOptional(),
            }),
          )
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns',
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetPrices: z
                .array(z.number().positive())
                .min(2)
                .meta({ description: 'assetPrices[t] is the price of the asset at the time t' }),
            }),
          )
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns/average',
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(1)
                .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
            }),
          )
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/returns/simulation/bootstrap',
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(2)
                .meta({
                  description:
                    'assetReturns[t] is the return of the asset over the time period t; all the assetReturns arrays must have the same length',
                }),
            }),
          )
          .min(2),
        bootstrapAverageBlockLength: z
          .number()
          .min(1)
          .meta({
            description:
              "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
          })
          .exactOptional(),
        bootstrapBlockLength: z
          .int()
          .min(2)
          .meta({
            description:
              "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
          })
          .exactOptional(),
        bootstrapMethod: z
          .enum(['iid', 'circularBlock', 'stationaryBlock'])
          .default('stationaryBlock')
          .meta({ description: 'The bootstrap method to use' })
          .exactOptional(),
        simulations: z
          .int()
          .min(1)
          .default(25)
          .meta({ description: 'The number of simulations to perform' })
          .exactOptional(),
        simulationsLength: z
          .int()
          .min(1)
          .meta({
            description:
              'The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/skewness',
    sValidator(
      'json',
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .min(3)
                .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
            }),
          )
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/variance',
    sValidator(
      'json',
      z.xor([
        z.object({
          assets: z
            .array(
              z.object({
                assetReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description: 'assetReturns[t] is the return of the asset at the time t',
                  }),
              }),
            )
            .min(1),
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
        }),
        z.object({
          assets: z
            .array(
              z.object({
                assetVolatility: z.number().min(0).meta({ description: 'The asset volatility' }),
              }),
            )
            .min(1),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/volatility',
    sValidator(
      'json',
      z.xor([
        z.object({
          assets: z
            .array(
              z.object({
                assetReturns: z
                  .array(z.number())
                  .min(2)
                  .meta({
                    description: 'assetReturns[t] is the return of the asset at the time t',
                  }),
              }),
            )
            .min(1),
        }),
        z.object({
          assets: z.int().min(2).meta({ description: 'The number of assets' }),
          assetsCovarianceMatrix: z
            .array(z.array(z.number()).min(2))
            .min(2)
            .meta({
              description:
                'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
            }),
        }),
        z.object({
          assets: z
            .array(
              z.object({
                assetVariance: z.number().min(0).meta({ description: 'The asset variance' }),
              }),
            )
            .min(1),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
