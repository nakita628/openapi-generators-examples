import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeyAuthSecurityScheme = {
  description:
    'An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n',
  in: 'header',
  name: 'X-API-Key',
  type: 'apiKey',
}

export const postAssetsAnalysisAbsorptionRatioHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assetsAbsorptionRatio: z
      .number()
      .meta({ description: 'The absorption ratio of the universe of assets' }),
  }),
})

export const postAssetsAnalysisTurbulenceIndexHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assetsTurbulenceIndex: z
      .number()
      .meta({ description: 'the turbulence index of the universe of assets' }),
  }),
})

export const postAssetsCorrelationMatrixHandler = defineHandler({
  json: z.xor([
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
  response: z.object({
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
  }),
})

export const postAssetsCorrelationMatrixBoundsHandler = defineHandler({
  json: z.object({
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
        description: 'assetsGroup[k] is the indexes of the assets belonging to the assets group',
      }),
  }),
  response: z.object({
    assetsCorrelationMatrixLowerBounds: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrixLowerBounds[i][j] is the lower bound of the correlation between the asset i and the asset j',
      }),
    assetsCorrelationMatrixUpperBounds: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrixUpperBounds[i][j] is the upper bound of the correlation between the asset i and the asset j',
      }),
  }),
})

export const postAssetsCorrelationMatrixDenoisedHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; assetsCorrelationMatrix is possibly null in case the denoising method did not manage to denoise the provided asset correlation matrix',
      }),
  }),
})

export const postAssetsCorrelationMatrixDistanceHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assetsCorrelationMatrixDistance: z
      .number()
      .min(0)
      .meta({ description: 'The computed distance between the two correlation matrices' }),
  }),
})

export const postAssetsCorrelationMatrixEffectiveRankHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
  }),
  response: z.object({
    assetsCorrelationMatrixEffectiveRank: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({ description: 'The effective rank of the asset correlation matrix' }),
  }),
})

export const postAssetsCorrelationMatrixInformativenessHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assetsCorrelationMatrixInformativeness: z
      .number()
      .min(0)
      .meta({ description: 'The informativeness of the asset correlation matrix' }),
  }),
})

export const postAssetsCorrelationMatrixNearestHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
  }),
})

export const postAssetsCorrelationMatrixRandomHandler = defineHandler({
  json: z.object({ assets: z.int().min(2).meta({ description: 'The number of assets' }) }),
  response: z.object({
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
  }),
})

export const postAssetsCorrelationMatrixShrinkageHandler = defineHandler({
  json: z.xor([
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
  response: z.object({
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
  }),
})

export const postAssetsCorrelationMatrixTheoryImpliedHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
  }),
})

export const postAssetsCorrelationMatrixValidationHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
  }),
  response: z.object({
    message: z
      .enum([
        'valid correlation matrix',
        'invalid correlation matrix - non symmetric matrix',
        'invalid correlation matrix - non positive diagonal elements',
        'invalid correlation matrix - non positive semi-definite matrix',
      ])
      .meta({ description: 'Indicates whether the matrix is a valid correlation matrix' }),
  }),
})

export const postAssetsCovarianceMatrixHandler = defineHandler({
  json: z.xor([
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
  response: z.object({
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
  }),
})

export const postAssetsCovarianceMatrixEffectiveRankHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
  }),
  response: z.object({
    assetsCovarianceMatrixEffectiveRank: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({ description: 'The effective rank of the asset covariance matrix' }),
  }),
})

export const postAssetsCovarianceMatrixExponentiallyWeightedHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
      }),
  }),
})

export const postAssetsCovarianceMatrixValidationHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
  }),
  response: z.object({
    message: z
      .enum([
        'valid covariance matrix',
        'invalid covariance matrix - non symmetric matrix',
        'invalid covariance matrix - non positive diagonal elements',
        'invalid covariance matrix - non positive semi-definite matrix',
      ])
      .meta({ description: 'Indicates whether the matrix is a valid covariance matrix' }),
  }),
})

export const postAssetsKurtosisHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assets: z.array(
      z.object({ assetKurtosis: z.number().meta({ description: 'The kurtosis of the asset' }) }),
    ),
  }),
})

export const postAssetsPricesAdjustedHandler = defineHandler({
  json: z.object({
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
                  .meta({ description: 'The unadjusted close price of the asset at the date t' }),
                date: z
                  .string()
                  .meta({
                    description: 'The date corresponding to the date t in format YYYY-MM-DD',
                  }),
              }),
            )
            .min(1)
            .meta({
              description: 'assetPrices[t] contains price information for the asset at the date t',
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
              description: 'assetSplits[t] contains split information for the asset at the date t',
            })
            .exactOptional(),
        }),
      )
      .min(1),
  }),
  response: z.object({
    assets: z.array(
      z.object({
        assetAdjustedPrices: z
          .array(
            z.object({
              date: z
                .string()
                .meta({ description: 'The date corresponding to the date t in format YYYY-MM-DD' }),
              dividendAdjustedClose: z
                .number()
                .positive()
                .meta({
                  description:
                    'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                })
                .exactOptional(),
              fullyAdjustedClose: z
                .number()
                .positive()
                .meta({
                  description:
                    'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                }),
              splitAdjustedClose: z
                .number()
                .positive()
                .meta({
                  description:
                    'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .meta({
            description:
              'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
          }),
      }),
    ),
  }),
})

export const postAssetsPricesAdjustedForwardHandler = defineHandler({
  json: z.object({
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
                  .meta({ description: 'The unadjusted close price of the asset at the date t' }),
                date: z
                  .string()
                  .meta({
                    description: 'The date corresponding to the date t in format YYYY-MM-DD',
                  }),
              }),
            )
            .min(1)
            .meta({
              description: 'assetPrices[t] contains price information for the asset at the date t',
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
              description: 'assetSplits[t] contains split information for the asset at the date t',
            })
            .exactOptional(),
        }),
      )
      .min(1),
  }),
  response: z.object({
    assets: z.array(
      z.object({
        assetAdjustedPrices: z
          .array(
            z.object({
              date: z
                .string()
                .meta({ description: 'The date corresponding to the date t in format YYYY-MM-DD' }),
              dividendAdjustedClose: z
                .number()
                .positive()
                .meta({
                  description:
                    'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                })
                .exactOptional(),
              fullyAdjustedClose: z
                .number()
                .positive()
                .meta({
                  description:
                    'The dividend(s) and split(s) adjusted close price of the asset at the date t',
                }),
              splitAdjustedClose: z
                .number()
                .positive()
                .meta({
                  description:
                    'The split(s) adjusted close price of the asset at the date t, only present if split(s) information are provided',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .meta({
            description:
              'assetAdjustedPrices[t] contains adjusted price information for the asset at the date t',
          }),
      }),
    ),
  }),
})

export const postAssetsReturnsHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assets: z.array(
      z.object({
        assetReturns: z
          .array(z.number())
          .meta({
            description:
              'assetReturns[t] is the arithmetic return of the asset from the time t-1 to the time t, in percentage',
          }),
      }),
    ),
  }),
})

export const postAssetsReturnsAverageHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assets: z.array(
      z.object({
        assetAverageReturn: z
          .number()
          .meta({ description: 'The arithmetic average return of the asset' }),
      }),
    ),
  }),
})

export const postAssetsReturnsSimulationBootstrapHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    simulations: z.array(
      z.object({
        assets: z
          .array(
            z.object({
              assetReturns: z
                .array(z.number())
                .meta({
                  description:
                    'assetReturns[t] is the simulated return of the i-th asset for the t-th time period, in percentage',
                }),
            }),
          )
          .meta({ description: 'assets[i] is the data for the i-th asset' }),
      }),
    ),
  }),
})

export const postAssetsSkewnessHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    assets: z.array(
      z.object({ assetSkewness: z.number().meta({ description: 'The skewness of the asset' }) }),
    ),
  }),
})

export const postAssetsVarianceHandler = defineHandler({
  json: z.xor([
    z.object({
      assets: z
        .array(
          z.object({
            assetReturns: z
              .array(z.number())
              .min(2)
              .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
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
  response: z.object({
    assets: z.array(
      z.object({
        assetVariance: z.number().min(0).meta({ description: 'The variance of the asset' }),
      }),
    ),
  }),
})

export const postAssetsVolatilityHandler = defineHandler({
  json: z.xor([
    z.object({
      assets: z
        .array(
          z.object({
            assetReturns: z
              .array(z.number())
              .min(2)
              .meta({ description: 'assetReturns[t] is the return of the asset at the time t' }),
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
  response: z.object({
    assets: z.array(
      z.object({
        assetVolatility: z.number().min(0).meta({ description: 'The volatility of the asset' }),
      }),
    ),
  }),
})

export const postFactorsResidualizationHandler = defineHandler({
  json: z.object({
    factors: z
      .array(
        z.object({
          factorReturns: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
            }),
        }),
      )
      .min(2),
    residualizedFactor: z
      .int()
      .min(1)
      .meta({ description: 'The index of the factor to residualize' }),
  }),
  response: z.object({
    residualizedFactorReturns: z
      .array(z.number())
      .meta({
        description:
          'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
      }),
  }),
})

export const postPortfolioAnalysisAlphaHandler = defineHandler({
  json: z.xor([
    z.object({
      benchmarkReturns: z
        .array(z.number())
        .min(2)
        .meta({
          description:
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
        }),
      portfolios: z
        .array(
          z.object({
            portfolioReturns: z
              .array(z.number())
              .min(2)
              .meta({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
          }),
        )
        .min(1),
      riskFreeRate: z
        .number()
        .meta({ description: 'The risk free rate, assumed to be constant for any time t' })
        .exactOptional(),
    }),
    z.object({
      benchmarkReturns: z
        .array(z.number())
        .min(2)
        .meta({
          description:
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
        }),
      portfolios: z
        .array(
          z.object({
            portfolioReturns: z
              .array(z.number())
              .min(2)
              .meta({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
          }),
        )
        .min(1),
      riskFreeReturns: z
        .array(z.number())
        .min(2)
        .meta({
          description:
            'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
        })
        .exactOptional(),
    }),
  ]),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioAlpha: z
            .number()
            .meta({
              description:
                "The portfolio Jensen's alpha, which correponds to the portfolio excess return adjusted for the systematic risk in the Capital Asset Pricing Model (CAPM)",
            }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisBetaHandler = defineHandler({
  json: z.xor([
    z.object({
      benchmarkReturns: z
        .array(z.number())
        .min(2)
        .meta({
          description:
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
        }),
      portfolios: z
        .array(
          z.object({
            portfolioReturns: z
              .array(z.number())
              .min(2)
              .meta({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
          }),
        )
        .min(1),
      riskFreeRate: z
        .number()
        .meta({ description: 'The risk free rate, assumed to be constant for any time t' })
        .exactOptional(),
    }),
    z.object({
      benchmarkReturns: z
        .array(z.number())
        .min(2)
        .meta({
          description:
            'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
        }),
      portfolios: z
        .array(
          z.object({
            portfolioReturns: z
              .array(z.number())
              .min(2)
              .meta({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the length of the benchmarkReturns array',
              }),
          }),
        )
        .min(1),
      riskFreeReturns: z
        .array(z.number())
        .min(2)
        .meta({
          description:
            'riskFreeReturns[t] is the risk free return at the time t; the riskFreeReturns array must have the same length as all the portfolioReturns arrays',
        })
        .exactOptional(),
    }),
  ]),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioBeta: z
            .number()
            .meta({
              description:
                'The portfolio beta, which correponds to the portfolio systematic risk in the Capital Asset Pricing Model (CAPM)',
            }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisConditionalValueAtRiskHandler = defineHandler({
  json: z.object({
    alpha: z.number().positive().lt(1).meta({ description: 'The conditional value at risk level' }),
    portfolios: z
      .array(
        z.object({
          portfolioValues: z
            .array(z.number().positive())
            .min(2)
            .meta({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioConditionalValueAtRisk: z
            .number()
            .meta({ description: 'The conditional value at risk of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisContributionsReturnHandler = defineHandler({
  json: z.object({
    assets: z.int().min(1).meta({ description: 'The number of assets' }),
    assetsGroups: z
      .array(
        z
          .array(z.int().min(1))
          .min(2)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
          }),
      )
      .min(1)
      .exactOptional(),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    portfolios: z
      .array(
        z.object({
          assetsWeights: z
            .array(z.number().min(0).max(1))
            .min(1)
            .meta({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        assetsGroupsReturnContributions: z
          .array(z.number())
          .min(1)
          .meta({
            description:
              'assetsGroupsReturnContributions[k] is the return contribution of the group of assets k to the return of the portfolio',
          })
          .exactOptional(),
        assetsReturnContributions: z
          .array(z.number())
          .min(1)
          .meta({
            description:
              'assetsReturnContributions[i] is the return contribution of the asset i to the return of the portfolio',
          }),
      }),
    ),
  }),
})

export const postPortfolioAnalysisContributionsRiskHandler = defineHandler({
  json: z.object({
    assets: z.int().min(1).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsGroups: z
      .array(
        z
          .array(z.int().min(1))
          .min(2)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'assetsGroups[k] is the indexes of the assets belonging to the assets group k',
          }),
      )
      .min(1)
      .exactOptional(),
    portfolios: z
      .array(
        z.object({
          assetsWeights: z
            .array(z.number().min(0).max(1))
            .min(1)
            .meta({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        assetsGroupsRiskContributions: z
          .array(z.number())
          .min(1)
          .meta({
            description:
              'assetsGroupsRiskContributions[k] is the risk contribution of the group of assets k to the risk of the portfolio',
          })
          .exactOptional(),
        assetsRiskContributions: z
          .array(z.number())
          .min(1)
          .meta({
            description:
              'assetsRiskContributions[i] is the risk contribution of the asset i to the risk of the portfolio',
          }),
      }),
    ),
  }),
})

export const postPortfolioAnalysisCorrelationSpectrumHandler = defineHandler({
  json: z.xor([
    z.object({
      assets: z.int().min(2).meta({ description: 'The number of assets' }),
      assetsCovarianceMatrix: z
        .array(z.array(z.number()).min(2))
        .min(2)
        .meta({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      portfolios: z
        .array(
          z.object({
            assetsWeights: z
              .array(z.number().min(0).max(1))
              .min(1)
              .meta({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        )
        .min(1),
    }),
    z.object({
      assets: z
        .array(
          z.object({
            assetPrices: z
              .array(z.number().positive())
              .min(2)
              .meta({
                description:
                  'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
              }),
          }),
        )
        .min(1),
      portfolios: z
        .array(
          z.object({
            portfolioValues: z
              .array(z.number().positive())
              .min(2)
              .meta({
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
              }),
          }),
        )
        .min(1),
    }),
  ]),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioCorrelationSpectrum: z
          .array(z.number().min(-1).max(1))
          .min(2)
          .meta({ description: 'The correlation spectrum of the portfolio' }),
      }),
    ),
  }),
})

export const postPortfolioAnalysisDiversificationRatioHandler = defineHandler({
  json: z.xor([
    z.object({
      assets: z.int().min(2).meta({ description: 'The number of assets' }),
      assetsCovarianceMatrix: z
        .array(z.array(z.number()).min(2))
        .min(2)
        .meta({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      portfolios: z
        .array(
          z.object({
            assetsWeights: z
              .array(z.number().min(0).max(1))
              .min(1)
              .meta({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        )
        .min(1),
    }),
    z.object({
      assets: z
        .array(
          z.object({
            assetPrices: z
              .array(z.number().positive())
              .min(2)
              .meta({
                description:
                  'assetPrices[t] is the price of the asset at the time t; all the assetPrices arrays must have the same length',
              }),
          }),
        )
        .min(1),
      portfolios: z
        .array(
          z.object({
            portfolioValues: z
              .array(z.number().positive())
              .min(2)
              .meta({
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length, equal to the common length of the assetPrices arrays',
              }),
          }),
        )
        .min(1),
    }),
  ]),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioDiversificationRatio: z
          .number()
          .min(0)
          .meta({ description: 'The diversification ratio of the portfolio' }),
      }),
    ),
  }),
})

export const postPortfolioAnalysisDrawdownsHandler = defineHandler({
  json: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioValues: z
            .array(z.number().positive())
            .meta({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioDrawdowns: z
          .array(z.number().min(0))
          .min(1)
          .meta({
            description:
              'portfolioDrawdowns[t] is the value of the drawdown function at the time t',
          }),
        portfolioWorstDrawdowns: z
          .array(
            z.object({
              drawdownBottom: z.int().min(0),
              drawdownDepth: z.number().min(0),
              drawdownEnd: z.int().min(0),
              drawdownStart: z.int().min(0),
            }),
          )
          .min(1),
      }),
    ),
  }),
})

export const postPortfolioAnalysisEffectiveNumberOfBetsHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    factorsExtractionMethod: z
      .enum([
        'principalComponentAnalysis',
        'exactMinimumLinearTorsion',
        'approximateMinimumLinearTorsion',
      ])
      .default('exactMinimumLinearTorsion')
      .meta({
        description:
          'The method used to extract the uncorrelated risk factors from the asset covariance matrix',
      })
      .exactOptional(),
    portfolios: z
      .array(
        z.object({
          assetsWeights: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioEffectiveNumberOfBets: z
          .number()
          .min(0)
          .meta({ description: 'The effective number of bets of the portfolio' }),
      }),
    ),
  }),
})

export const postPortfolioAnalysisFactorsExposuresHandler = defineHandler({
  json: z
    .looseObject({
      factors: z
        .array(
          z.object({
            factorReturns: z
              .array(z.number())
              .min(2)
              .meta({
                description:
                  'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length, equal to the common length of the portfolioReturns arrays',
              }),
          }),
        )
        .min(1)
        .exactOptional(),
      portfolios: z
        .array(
          z.object({
            portfolioReturns: z
              .array(z.number())
              .min(2)
              .meta({
                description:
                  'portfolioReturns[t] is the return of the portfolio at the time t, all the portfolioReturns arrays must have the same length, equal to the common length of the factorReturns arrays',
              }),
          }),
        )
        .min(1),
    })
    .refine((val) => ['factorReturns'].every((key) => key in val)),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioAlpha: z
            .number()
            .meta({
              description:
                'The portfolio alpha, which correponds to the portion of the portfolio returns that cannot be explained by the portfolio factor exposures',
            }),
          portfolioBetas: z
            .array(z.number())
            .min(1)
            .meta({
              description:
                'The portfolio betas, which correspond to the portfolio factor exposures',
            }),
          portfolioRSquared: z
            .number()
            .meta({
              description:
                'The portfolio R^2, which indicates how much of the variability in the portfolio returns can be explained by the portfolio factor exposures; generally, the higher the R^2 the better the portfolio factor exposures explain the portfolio returns',
            }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisMeanVarianceEfficientFrontierHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    portfolios: z
      .int()
      .min(2)
      .default(25)
      .meta({
        description: 'The number of portfolios to compute on the mean-variance efficient frontier',
      })
      .exactOptional(),
  }),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          assetsWeights: z
            .array(z.number().min(0).max(1))
            .min(2)
            .meta({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          portfolioReturn: z
            .number()
            .meta({ description: 'The arithmetic return of the portfolio' }),
          portfolioVolatility: z
            .number()
            .min(0)
            .meta({ description: 'The volatility of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    portfolios: z
      .int()
      .min(2)
      .default(25)
      .meta({
        description:
          'The number of portfolios to compute on the mean-variance minimum variance frontier',
      })
      .exactOptional(),
  }),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          assetsWeights: z
            .array(z.number().min(0).max(1))
            .min(2)
            .meta({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
          portfolioReturn: z
            .number()
            .meta({ description: 'The arithmetic return of the portfolio' }),
          portfolioVolatility: z
            .number()
            .min(0)
            .meta({ description: 'The volatility of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisReturnHandler = defineHandler({
  json: z.xor([
    z.object({
      assets: z.int().min(1).meta({ description: 'The number of assets' }),
      assetsReturns: z
        .array(z.number())
        .min(1)
        .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      portfolios: z
        .array(
          z.object({
            assetsWeights: z
              .array(z.number().min(0).max(1))
              .min(1)
              .meta({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        )
        .min(1),
    }),
    z.object({
      portfolios: z
        .array(
          z.object({
            portfolioValues: z
              .array(z.number().positive())
              .min(2)
              .meta({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        )
        .min(1),
    }),
  ]),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioReturn: z
            .number()
            .meta({ description: 'The arithmetic return of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisReturnsAverageHandler = defineHandler({
  json: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioValues: z
            .array(z.number().positive())
            .meta({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioAverageReturn: z
          .number()
          .meta({ description: 'The arithmetic average return of the portfolio' }),
      }),
    ),
  }),
})

export const postPortfolioAnalysisSharpeRatioHandler = defineHandler({
  json: z.xor([
    z.object({
      assets: z.int().min(2).meta({ description: 'The number of assets' }),
      assetsCovarianceMatrix: z
        .array(z.array(z.number()).min(2))
        .min(2)
        .meta({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: z
        .array(z.number())
        .min(2)
        .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      portfolios: z
        .array(
          z.object({
            assetsWeights: z
              .array(z.number().min(0).max(1))
              .min(2)
              .meta({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        )
        .min(1),
      riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
    }),
    z.object({
      portfolios: z
        .array(
          z.object({
            portfolioValues: z
              .array(z.number().positive())
              .min(2)
              .meta({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        )
        .min(1),
      riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
    }),
  ]),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioSharpeRatio: z
            .number()
            .meta({ description: 'The Sharpe ratio of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisSharpeRatioBiasAdjustedHandler = defineHandler({
  json: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioValues: z
            .array(z.number().positive())
            .min(4)
            .meta({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      )
      .min(1),
    riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
  }),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioBiasAdjustedSharpeRatio: z
            .number()
            .meta({ description: 'The bias-adjusted Sharpe ratio of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisSharpeRatioConfidenceIntervalHandler = defineHandler({
  json: z.object({
    confidenceIntervalType: z
      .enum(['twoSided', 'lowerOneSided', 'upperOneSided'])
      .default('twoSided')
      .meta({ description: 'The type of confidence interval to build' })
      .exactOptional(),
    confidenceLevel: z
      .number()
      .positive()
      .lt(1)
      .default(0.95)
      .meta({
        description: 'The confidence level of the confidence interval to build, in percentage',
      })
      .exactOptional(),
    portfolios: z
      .array(
        z.object({
          portfolioValues: z
            .array(z.number().positive())
            .min(4)
            .meta({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      )
      .min(1),
    riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
  }),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioSharpeRatioConfidenceInterval: z
            .array(z.number())
            .length(2)
            .meta({
              description:
                'portfolioSharpeRatioConfidenceInterval[0] (resp. portfolioSharpeRatioConfidenceInterval[1]) is the lower (resp. upper) bound of the built confidence interval, possibly equal to null in case of a negative infinite (resp. positive infinite) bound',
            }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisSharpeRatioProbabilisticHandler = defineHandler({
  json: z.xor([
    z.object({
      benchmarkSharpeRatio: z
        .number()
        .meta({
          description:
            'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
        }),
      portfolios: z
        .array(
          z.object({
            portfolioValues: z
              .array(z.number().positive())
              .min(4)
              .meta({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        )
        .min(1),
      riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
    }),
    z.object({
      benchmarkValues: z
        .array(z.number().positive())
        .min(4)
        .meta({
          description:
            'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
        }),
      portfolios: z
        .array(
          z.object({
            portfolioValues: z
              .array(z.number().positive())
              .min(4)
              .meta({
                description:
                  'portfolioValues[t] is the value of the portfolio at the time t; all the portfolioValues arrays must have the same length as the benchmarkValues array',
              }),
          }),
        )
        .min(1),
      riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
    }),
  ]),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioProbabilisticSharpeRatio: z
            .number()
            .meta({
              description: 'The probabilistic Sharpe ratio of the portfolio, in percentage',
            }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthHandler =
  defineHandler({
    json: z.xor([
      z.object({
        benchmarkSharpeRatio: z
          .number()
          .meta({
            description:
              'The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values',
          }),
        confidenceLevel: z
          .number()
          .positive()
          .lt(1)
          .default(0.95)
          .meta({
            description: 'The confidence level of the minimum track record length, in percentage',
          })
          .exactOptional(),
        portfolios: z
          .array(
            z.object({
              portfolioValues: z
                .array(z.number().positive())
                .min(4)
                .meta({
                  description: 'portfolioValues[t] is the value of the portfolio at the time t',
                }),
            }),
          )
          .min(1),
        riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      }),
      z
        .looseObject({
          benchmarkValues: z
            .array(z.number().positive())
            .min(4)
            .meta({
              description:
                'benchmarkValues[t] is the value of the benchmark at the time t; the benchmarkValues array must have the same length as all the portfolioValues arrays',
            })
            .exactOptional(),
          confidenceLevel: z
            .number()
            .positive()
            .lt(1)
            .default(0.95)
            .meta({
              description: 'The confidence level of the minimum track record length, in percentage',
            })
            .exactOptional(),
          portfolios: z
            .array(
              z.object({
                portfolioValues: z
                  .array(z.number().positive())
                  .min(4)
                  .meta({
                    description: 'portfolioValues[t] is the value of the portfolio at the time t',
                  }),
              }),
            )
            .min(1),
          riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
        })
        .refine((val) => ['benchmarkSharpeRatio'].every((key) => key in val)),
    ]),
    response: z.object({
      portfolios: z
        .array(
          z.object({
            portfolioSharpeRatioMinimumTrackRecordLength: z
              .number()
              .meta({
                description:
                  'The minimum track record length of the portfolio, in number of required arithmetic returns, possibly equal to null in case the minimum track record length does not exist',
              }),
          }),
        )
        .min(1),
    }),
  })

export const postPortfolioAnalysisTrackingErrorHandler = defineHandler({
  json: z.object({
    benchmarkReturns: z
      .array(z.number())
      .min(2)
      .meta({
        description:
          'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays',
      }),
    portfolios: z
      .array(
        z.object({
          portfolioReturns: z
            .array(z.number())
            .min(2)
            .meta({
              description:
                'portfolioReturns[t] is the return of the portfolio at the time t, the portfolioReturns must have the same length as the benchmarkReturns array',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioTrackingError: z
            .number()
            .min(0)
            .meta({ description: 'The tracking error of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisUlcerIndexHandler = defineHandler({
  json: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioValues: z
            .array(z.number().positive())
            .min(2)
            .meta({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      )
      .min(1),
    riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioUlcerIndex: z.number().meta({ description: 'The Ulcer Index of the portfolio' }),
      }),
    ),
  }),
})

export const postPortfolioAnalysisUlcerPerformanceIndexHandler = defineHandler({
  json: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioValues: z
            .array(z.number().positive())
            .min(2)
            .meta({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      )
      .min(1),
    riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioUlcerPerformanceIndex: z
          .number()
          .meta({ description: 'The Ulcer Performance Index of the portfolio' }),
      }),
    ),
  }),
})

export const postPortfolioAnalysisValueAtRiskHandler = defineHandler({
  json: z.object({
    alpha: z.number().positive().lt(1).meta({ description: 'The value at risk level' }),
    portfolios: z
      .array(
        z.object({
          portfolioValues: z
            .array(z.number().positive())
            .min(2)
            .meta({
              description: 'portfolioValues[t] is the value of the portfolio at the time t',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioValueAtRisk: z
            .number()
            .meta({ description: 'The value at risk of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioAnalysisVolatilityHandler = defineHandler({
  json: z.xor([
    z.object({
      assets: z.int().min(2).meta({ description: 'The number of assets' }),
      assetsCovarianceMatrix: z
        .array(z.array(z.number()).min(2))
        .min(2)
        .meta({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      portfolios: z
        .array(
          z.object({
            assetsWeights: z
              .array(z.number().min(0).max(1))
              .min(2)
              .meta({
                description:
                  'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
              }),
          }),
        )
        .min(1),
    }),
    z.object({
      portfolios: z
        .array(
          z.object({
            portfolioValues: z
              .array(z.number().positive())
              .min(2)
              .meta({
                description: 'portfolioValues[t] is the value of the portfolio at the time t',
              }),
          }),
        )
        .min(1),
    }),
  ]),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          portfolioVolatility: z
            .number()
            .min(0)
            .meta({ description: 'The volatility of the portfolio' }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioConstructionInvestableHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsGroups: z
      .array(
        z
          .array(z.int().min(1))
          .min(2)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; requires either assetsGroupsWeights or maximumAssetsGroupsWeights to be present',
          }),
      )
      .min(1)
      .exactOptional(),
    assetsGroupsWeights: z
      .array(z.number().min(0).max(1))
      .min(1)
      .meta({
        description:
          'assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
      })
      .exactOptional(),
    assetsMinimumNotionalValues: z
      .array(z.number().min(0).default(0))
      .min(2)
      .meta({
        description:
          'assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio',
      })
      .exactOptional(),
    assetsMinimumPositions: z
      .array(z.number().positive().default(1))
      .min(2)
      .meta({
        description:
          'assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)',
      })
      .exactOptional(),
    assetsPrices: z
      .array(z.number().positive())
      .min(2)
      .meta({ description: 'assetsPrices[i] is the price of the asset i' }),
    assetsSizeLots: z
      .array(z.number().positive().default(1))
      .min(2)
      .meta({
        description:
          'assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)',
      })
      .exactOptional(),
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)',
      })
      .exactOptional(),
    maximumAssetsGroupsWeights: z
      .array(z.number().min(0).max(1))
      .min(1)
      .meta({
        description:
          'maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present',
      })
      .exactOptional(),
    portfolioValue: z
      .number()
      .positive()
      .meta({ description: 'The monetary value of the portfolio' }),
  }),
  response: z.object({
    assetsPositions: z
      .array(z.number().min(0))
      .min(2)
      .meta({
        description: 'assetsPositions[i] is the number of shares of the asset i in the portfolio',
      }),
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioConstructionMimickingHandler = defineHandler({
  json: z.object({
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
    benchmarkReturns: z
      .array(z.number())
      .min(2)
      .meta({
        description:
          'benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays',
      }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioConstructionRandomHandler = defineHandler({
  json: z.object({
    assets: z.int().min(1).meta({ description: 'The number of assets' }),
    constraints: z
      .object({
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    portfolios: z
      .int()
      .min(1)
      .default(25)
      .meta({ description: 'The number of portfolios to construct' })
      .exactOptional(),
  }),
  response: z.object({
    portfolios: z
      .array(
        z.object({
          assetsWeights: z
            .array(z.number().min(0).max(1))
            .min(1)
            .meta({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      )
      .min(1),
  }),
})

export const postPortfolioOptimizationEqualRiskContributionsHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    constraints: z
      .object({
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationEqualSharpeRatioContributionsHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(2)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationEqualVolatilityWeightedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsVolatilities: z
      .array(z.number().min(0))
      .min(2)
      .meta({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationEqualWeightedHandler = defineHandler({
  json: z.object({ assets: z.int().min(2).meta({ description: 'The number of assets' }) }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationHierarchicalRiskParityHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    clusteringMethod: z
      .enum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'])
      .default('singleLinkage')
      .meta({ description: 'The hierarchical clustering method to use' })
      .exactOptional(),
    clusteringOrdering: z
      .enum(['r-hclust', 'optimal'])
      .default('r-hclust')
      .meta({ description: 'The order to impose on the hierarchical clustering tree leaves' })
      .exactOptional(),
    constraints: z
      .object({
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationHierarchicalRiskParityClusteringBasedHandler = defineHandler({
  json: z.object({
    acrossClusterAllocationMethod: z
      .enum(['equalWeighting', 'inverseVolatility', 'inverseVariance'])
      .default('equalWeighting')
      .meta({ description: 'The allocation method to use across clusters' })
      .exactOptional(),
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    clusteringMethod: z
      .enum(['singleLinkage', 'averageLinkage', 'completeLinkage', 'wardLinkage'])
      .default('wardLinkage')
      .meta({ description: 'The hierarchical clustering method to use' })
      .exactOptional(),
    clusteringOrdering: z
      .enum(['r-hclust', 'optimal'])
      .default('r-hclust')
      .meta({ description: 'The order to impose on the hierarchical clustering tree leaves' })
      .exactOptional(),
    clusters: z
      .int()
      .min(1)
      .meta({
        description:
          'The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference',
      })
      .exactOptional(),
    constraints: z
      .object({
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    withinClusterAllocationMethod: z
      .enum(['equalWeighting', 'inverseVolatility', 'inverseVariance'])
      .default('equalWeighting')
      .meta({ description: 'The allocation method to use within clusters' })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationInverseVarianceWeightedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsVariances: z
      .array(z.number().min(0))
      .min(2)
      .meta({ description: 'assetsVariances[i] is the variance of the asset i' }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationInverseVolatilityWeightedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsVolatilities: z
      .array(z.number().min(0))
      .min(2)
      .meta({ description: 'assetsVolatilities[i] is the volatility of the asset i' }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMarketCapitalizationWeightedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsMarketCapitalizations: z
      .array(z.number().min(0))
      .min(2)
      .meta({
        description: 'assetsMarketCapitalizations[i] is the market capitalization of the asset i',
      }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMaximumDecorrelationHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' })
      .exactOptional(),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMaximumReturnHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      })
      .exactOptional(),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMaximumReturnDiversifiedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      })
      .exactOptional(),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        deltaReturn: z
          .number()
          .min(0)
          .default(0.1)
          .meta({ description: 'The relative tolerance over the maximum return portfolio return' })
          .exactOptional(),
        deltaVolatility: z
          .number()
          .min(0)
          .default(0.1)
          .meta({
            description:
              'The relative tolerance over the maximum return portfolio volatility, if applicable',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMaximumReturnSubsetResamplingBasedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      })
      .exactOptional(),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    subsetPortfolios: z
      .int()
      .min(1)
      .default(128)
      .meta({
        description:
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
      })
      .exactOptional(),
    subsetPortfoliosAggregationMethod: z
      .enum(['average', 'median'])
      .default('average')
      .meta({ description: 'The method to aggregate the subset portfolios' })
      .exactOptional(),
    subsetPortfoliosEnumerationMethod: z
      .enum(['complete', 'randomSampling'])
      .default('randomSampling')
      .meta({ description: 'The method to enumerate the subset portfolios' })
      .exactOptional(),
    subsetSize: z
      .int()
      .min(2)
      .meta({
        description:
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMaximumSharpeRatioHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMaximumSharpeRatioDiversifiedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        deltaReturn: z
          .number()
          .min(0)
          .default(0.1)
          .meta({
            description: 'The relative tolerance over the maximum Sharpe ratio portfolio return',
          })
          .exactOptional(),
        deltaVolatility: z
          .number()
          .min(0)
          .default(0.1)
          .meta({
            description:
              'The relative tolerance over the maximum Sharpe ratio portfolio volatility',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedHandler =
  defineHandler({
    json: z.object({
      assets: z.int().min(2).meta({ description: 'The number of assets' }),
      assetsCovarianceMatrix: z
        .array(z.array(z.number()).min(2))
        .min(2)
        .meta({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: z
        .array(z.number())
        .min(1)
        .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: z
        .object({
          assetsGroups: z
            .array(
              z
                .array(z.int().min(1))
                .min(2)
                .refine((val) => new Set(val).size === val.length)
                .meta({
                  description:
                    'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
                }),
            )
            .min(1)
            .exactOptional(),
          assetsGroupsMatrix: z
            .array(z.array(z.number()).min(2))
            .min(1)
            .meta({
              description:
                'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
            })
            .exactOptional(),
          maximumAssetsGroupsWeights: z
            .array(z.number())
            .meta({
              description:
                'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
            })
            .exactOptional(),
          maximumAssetsWeights: z
            .array(z.number().min(0).max(1))
            .meta({
              description:
                'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
            })
            .exactOptional(),
          maximumPortfolioExposure: z
            .number()
            .min(0)
            .max(1)
            .default(1)
            .meta({
              description:
                'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
            })
            .exactOptional(),
          minimumAssetsWeights: z
            .array(z.number().min(0).max(1))
            .meta({
              description:
                'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
            })
            .exactOptional(),
          minimumPortfolioExposure: z
            .number()
            .min(0)
            .max(1)
            .default(1)
            .meta({
              description:
                'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
            })
            .exactOptional(),
        })
        .exactOptional(),
      riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
      subsetPortfolios: z
        .int()
        .min(1)
        .default(128)
        .meta({
          description:
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        })
        .exactOptional(),
      subsetPortfoliosAggregationMethod: z
        .enum(['average', 'median'])
        .default('average')
        .meta({ description: 'The method to aggregate the subset portfolios' })
        .exactOptional(),
      subsetPortfoliosEnumerationMethod: z
        .enum(['complete', 'randomSampling'])
        .default('randomSampling')
        .meta({ description: 'The method to enumerate the subset portfolios' })
        .exactOptional(),
      subsetSize: z
        .int()
        .min(2)
        .meta({
          description:
            'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
        })
        .exactOptional(),
    }),
    response: z.object({
      assetsWeights: z
        .array(z.number().min(0).max(1))
        .min(2)
        .meta({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  })

export const postPortfolioOptimizationMaximumUlcerPerformanceIndexHandler = defineHandler({
  json: z.object({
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
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    riskFreeRate: z.number().meta({ description: 'The risk free rate' }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMeanVarianceEfficientHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z.object({
      assetsGroups: z
        .array(
          z
            .array(z.int().min(1))
            .min(2)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
        )
        .min(1)
        .exactOptional(),
      assetsGroupsMatrix: z
        .array(z.array(z.number()).min(2))
        .min(1)
        .meta({
          description:
            'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
        })
        .exactOptional(),
      maximumAssetsGroupsWeights: z
        .array(z.number())
        .meta({
          description:
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
        })
        .exactOptional(),
      maximumAssetsWeights: z
        .array(z.number().min(0).max(1))
        .meta({
          description:
            'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
        })
        .exactOptional(),
      maximumPortfolioExposure: z
        .number()
        .min(0)
        .max(1)
        .default(1)
        .meta({
          description:
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
        })
        .exactOptional(),
      minimumAssetsWeights: z
        .array(z.number().min(0).max(1))
        .meta({
          description:
            'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
        })
        .exactOptional(),
      minimumPortfolioExposure: z
        .number()
        .min(0)
        .max(1)
        .default(1)
        .meta({
          description:
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
        })
        .exactOptional(),
      portfolioReturn: z
        .number()
        .meta({
          description: 'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
        })
        .exactOptional(),
      portfolioVolatility: z
        .number()
        .min(0)
        .meta({
          description: 'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
        })
        .exactOptional(),
      riskTolerance: z
        .number()
        .min(0)
        .meta({
          description:
            'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
        })
        .exactOptional(),
    }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMeanVarianceEfficientDiversifiedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
    constraints: z.object({
      assetsGroups: z
        .array(
          z
            .array(z.int().min(1))
            .min(2)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description:
                'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
            }),
        )
        .min(1)
        .exactOptional(),
      assetsGroupsMatrix: z
        .array(z.array(z.number()).min(2))
        .min(1)
        .meta({
          description:
            'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
        })
        .exactOptional(),
      deltaReturn: z
        .number()
        .min(0)
        .default(0.1)
        .meta({
          description: 'The relative tolerance over the mean-variance efficient portfolio return',
        })
        .exactOptional(),
      deltaVolatility: z
        .number()
        .min(0)
        .default(0.1)
        .meta({
          description:
            'The relative tolerance over the mean-variance efficient portfolio volatility',
        })
        .exactOptional(),
      maximumAssetsGroupsWeights: z
        .array(z.number())
        .meta({
          description:
            'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
        })
        .exactOptional(),
      maximumAssetsWeights: z
        .array(z.number().min(0).max(1))
        .meta({
          description:
            'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
        })
        .exactOptional(),
      maximumPortfolioExposure: z
        .number()
        .min(0)
        .max(1)
        .default(1)
        .meta({
          description:
            'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
        })
        .exactOptional(),
      minimumAssetsWeights: z
        .array(z.number().min(0).max(1))
        .meta({
          description:
            'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
        })
        .exactOptional(),
      minimumPortfolioExposure: z
        .number()
        .min(0)
        .max(1)
        .default(1)
        .meta({
          description:
            'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
        })
        .exactOptional(),
      portfolioReturn: z
        .number()
        .meta({
          description: 'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
        })
        .exactOptional(),
      portfolioVolatility: z
        .number()
        .min(0)
        .meta({
          description: 'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
        })
        .exactOptional(),
      riskTolerance: z
        .number()
        .min(0)
        .meta({
          description:
            'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
        })
        .exactOptional(),
    }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedHandler =
  defineHandler({
    json: z.object({
      assets: z.int().min(2).meta({ description: 'The number of assets' }),
      assetsCovarianceMatrix: z
        .array(z.array(z.number()).min(2))
        .min(2)
        .meta({
          description:
            'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
        }),
      assetsReturns: z
        .array(z.number())
        .min(1)
        .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' }),
      constraints: z.object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
        portfolioReturn: z
          .number()
          .meta({
            description:
              'The portfolio return; exclusive with portfolioVolatility and riskTolerance',
          })
          .exactOptional(),
        portfolioVolatility: z
          .number()
          .min(0)
          .meta({
            description:
              'The portfolio volatility; exclusive with portfolioReturn and riskTolerance',
          })
          .exactOptional(),
        riskTolerance: z
          .number()
          .min(0)
          .meta({
            description:
              'The portfolio risk tolerance; exclusive with portfolioReturn and portfolioVolatility',
          })
          .exactOptional(),
      }),
      subsetPortfolios: z
        .int()
        .min(1)
        .default(128)
        .meta({
          description:
            'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
        })
        .exactOptional(),
      subsetPortfoliosAggregationMethod: z
        .enum(['average', 'median'])
        .default('average')
        .meta({ description: 'The method to aggregate the subset portfolios' })
        .exactOptional(),
      subsetPortfoliosEnumerationMethod: z
        .enum(['complete', 'randomSampling'])
        .default('randomSampling')
        .meta({ description: 'The method to enumerate the subset portfolios' })
        .exactOptional(),
      subsetSize: z
        .int()
        .min(2)
        .meta({
          description:
            'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
        })
        .exactOptional(),
    }),
    response: z.object({
      assetsWeights: z
        .array(z.number().min(0).max(1))
        .min(2)
        .meta({
          description:
            'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
        }),
    }),
  })

export const postPortfolioOptimizationMinimumCorrelationHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2),
    assetsCorrelationMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided',
      }),
    assetsVolatilities: z
      .array(z.number().min(0))
      .min(2)
      .meta({
        description:
          'assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided',
      }),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMinimumUlcerIndexHandler = defineHandler({
  json: z.object({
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
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMinimumVarianceHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' })
      .exactOptional(),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMinimumVarianceDiversifiedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' })
      .exactOptional(),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        deltaReturn: z
          .number()
          .min(0)
          .default(0.1)
          .meta({
            description:
              'The relative tolerance over the minimum variance portfolio return, if applicable',
          })
          .exactOptional(),
        deltaVolatility: z
          .number()
          .min(0)
          .default(0.1)
          .meta({
            description: 'The relative tolerance over the minimum variance portfolio volatility',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    assetsReturns: z
      .array(z.number())
      .min(1)
      .meta({ description: 'assetsReturns[i] is the arithmetic return of asset i' })
      .exactOptional(),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
    subsetPortfolios: z
      .int()
      .min(1)
      .default(128)
      .meta({
        description:
          'The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling',
      })
      .exactOptional(),
    subsetPortfoliosAggregationMethod: z
      .enum(['average', 'median'])
      .default('average')
      .meta({ description: 'The method to aggregate the subset portfolios' })
      .exactOptional(),
    subsetPortfoliosEnumerationMethod: z
      .enum(['complete', 'randomSampling'])
      .default('randomSampling')
      .meta({ description: 'The method to enumerate the subset portfolios' })
      .exactOptional(),
    subsetSize: z
      .int()
      .min(2)
      .meta({
        description:
          'The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets',
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioOptimizationMostDiversifiedHandler = defineHandler({
  json: z.object({
    assets: z.int().min(2).meta({ description: 'The number of assets' }),
    assetsCovarianceMatrix: z
      .array(z.array(z.number()).min(2))
      .min(2)
      .meta({
        description:
          'assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j',
      }),
    constraints: z
      .object({
        assetsGroups: z
          .array(
            z
              .array(z.int().min(1))
              .min(2)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'assetsGroups[k] is the indexes of the assets belonging to the assets group k in the portfolio; exclusive with assetsGroupsMatrix',
              }),
          )
          .min(1)
          .exactOptional(),
        assetsGroupsMatrix: z
          .array(z.array(z.number()).min(2))
          .min(1)
          .meta({
            description:
              'assetsGroupsMatrix[k][i] is the weight of the asset i in the group of assets k; exclusive with assetsGroups',
          })
          .exactOptional(),
        maximumAssetsGroupsWeights: z
          .array(z.number())
          .meta({
            description:
              'maximumAssetsGroupsWeights[k] is the maximum weight of the assets group k in the portfolio, in percentage between 0 and 1 if assetsGroups is provided',
          })
          .exactOptional(),
        maximumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'maximumAssetsWeights[i] is the maximum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        maximumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The maximum portfolio exposure; must be higher than or equal to minimumPortfolioExposure',
          })
          .exactOptional(),
        minimumAssetsWeights: z
          .array(z.number().min(0).max(1))
          .meta({
            description:
              'minimumAssetsWeights[i] is the minimum weight of the asset i in the portfolio, in percentage',
          })
          .exactOptional(),
        minimumPortfolioExposure: z
          .number()
          .min(0)
          .max(1)
          .default(1)
          .meta({
            description:
              'The minimum portfolio exposure; must be lower than or equal to maximumPortfolioExposure',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    assetsWeights: z
      .array(z.number().min(0).max(1))
      .min(2)
      .meta({
        description:
          'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
      }),
  }),
})

export const postPortfolioSimulationRebalancingDriftWeightHandler = defineHandler({
  json: z.object({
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
    portfolios: z
      .array(
        z.object({
          assetsWeights: z
            .array(z.number().min(0).max(1))
            .min(1)
            .meta({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioValues: z
          .array(z.number().min(0))
          .meta({ description: 'portfolioValues[t] is the value of the portfolio at the time t' }),
      }),
    ),
  }),
})

export const postPortfolioSimulationRebalancingFixedWeightHandler = defineHandler({
  json: z.object({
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
    portfolios: z
      .array(
        z.object({
          assetsWeights: z
            .array(z.number().min(0).max(1))
            .min(1)
            .meta({
              description:
                'assetsWeights[i] is the weight of the asset i in the portfolio, in percentage',
            }),
        }),
      )
      .min(1),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioValues: z
          .array(z.number().min(0))
          .meta({ description: 'portfolioValues[t] is the value of the portfolio at the time t' }),
      }),
    ),
  }),
})

export const postPortfolioSimulationRebalancingRandomWeightHandler = defineHandler({
  json: z.object({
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
    portfolios: z
      .int()
      .min(1)
      .default(25)
      .meta({ description: 'The number of portfolios to simulate' })
      .exactOptional(),
  }),
  response: z.object({
    portfolios: z.array(
      z.object({
        portfolioValues: z
          .array(z.number().min(0))
          .meta({ description: 'portfolioValues[t] is the value of the portfolio at the time t' }),
      }),
    ),
  }),
})
