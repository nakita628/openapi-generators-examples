import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const assetsHandler = new Hono()
  .post(
    '/assets/analysis/absorption-ratio',
    describeRoute({
      description:
        'Compute the absorption ratio associated to a universe of assets.\n\nReferences\n* [Mark Kritzman, Yuanzhen Li, Sebastien Page and Roberto Rigobon, Principal Components as a Measure of Systemic Risk, The Journal of Portfolio Management Summer 2011, 37 (4) 112-126](https://jpm.pm-research.com/content/37/4/112)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed absorption ratio of 2 assets',
                  value: { assetsAbsorptionRatio: 0.9123105625617661 },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsAbsorptionRatio: Schema.Number.annotate({
                      description: 'The absorption ratio of the universe of assets',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Absorption Ratio',
      tags: ['Assets / Analysis'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the turbulence index associated to a universe of assets.\n\nReferences\n* [M. Kritzman, Y. Li, Skulls, Financial Turbulence, and Risk Management,Financial Analysts Journal, Volume 66, Number 5, Pages 30-41, Year 2010](https://www.tandfonline.com/doi/abs/10.2469/faj.v66.n5.3)\n* [Kinlaw, W., Turkington, D. Correlation surprise. J Asset Manag 14, 385–399 (2013)](https://link.springer.com/article/10.1057/jam.2013.27)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed turbulence index of 2 assets',
                  value: { assetsTurbulenceIndex: 0.5624999999999999 },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsTurbulenceIndex: Schema.Number.annotate({
                      description: 'the turbulence index of the universe of assets',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Turbulence Index',
      tags: ['Assets / Analysis'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the Pearson asset correlation matrix from either:  \n* The asset returns\n* The asset covariance matrix\n\nReferences\n* [Wikipedia, Correlation and Dependence](https://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed correlation matrix',
                  value: {
                    assetsCorrelationMatrix: [
                      [1, 0.5],
                      [0.5, 1],
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Correlation Matrix',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the lower bounds and the upper bounds of an asset correlation matrix associated to a given group of assets.\n \n References\n * [Kawee Numpacharoen & Kornkanok Bunwong (2013) Boundaries of Correlation Adjustment with Applications to Financial Risk Management, Applied Mathematical Finance, 20:4, 403-414](http://dx.doi.org/10.1080/1350486X.2012.723517).\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Computed lower and upper bounds of a 3x3 correlation matrix associated to the group of the last 2 assets',
                  value: {
                    assetsCorrelationMatrixLowerBounds: [
                      [1, 0.5, 0.5, 0],
                      [0.5, 1, 0.5, 0.3],
                      [0.5, 0.5, 1, -0.6659],
                      [0, 0.3, -0.6659, 1],
                    ],
                    assetsCorrelationMatrixUpperBounds: [
                      [1, 0.5, 0.5, 0],
                      [0.5, 1, 0.5, 0.3],
                      [0.5, 0.5, 1, 0.8659],
                      [0, 0.3, 0.8659, 1],
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Correlation Matrix Bounds',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute a denoised asset correlation matrix, using one of the following methods:\n * The eigenvalues clipping method, described in the first reference, which is based on random matrix theory\n \n References\n * [Laurent Laloux, Pierre Cizeau, Jean-Philippe Bouchaud, and Marc Potters, Noise Dressing of Financial Correlation Matrices, Phys. Rev. Lett. 83, 1467](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.83.1467)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Denoised correlation matrix',
                  value: {
                    assetsCorrelationMatrix: [
                      [1, 0.6838346015086407, 0.7246659534718176],
                      [0.6838346015086407, 1, 0.6978824315038066],
                      [0.7246659534718176, 0.6978824315038066, 1],
                    ],
                  },
                },
                'Example of failing denoising method': {
                  description: 'No denoised correlation matrix',
                  value: { assetsCorrelationMatrix: null },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Denoised Correlation Matrix',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the distance between an asset correlation matrix and a reference correlation matrix, using one of the following distance metrics:\n* Euclidean distance (default), which is the distance induced by [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm)\n* Correlation matrix distance, defined in the first reference, which corresponds to [the cosine distance](https://en.wikipedia.org/wiki/Cosine_similarity) between the two vectorized asset correlation matrices\n* Bures distance, defined in the second reference\n\n References\n * [M. Herdin, N. Czink, H. Ozcelik and E. Bonek, Correlation matrix distance, a meaningful measure for evaluation of non-stationary MIMO channels, 2005 IEEE 61st Vehicular Technology Conference, 2005, pp. 136-140 Vol. 1](https://ieeexplore.ieee.org/document/1543265)\n * [Rajendra Bhatia, Tanvi Jain, Yongdo Lim, On the Bures–Wasserstein distance between positive definite matrices, Expositiones Mathematicae, Volume 37, Issue 2, 2019](https://www.sciencedirect.com/science/article/pii/S0723086918300021)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed distance',
                  value: { assetsCorrelationMatrixDistance: 0.8366600265340757 },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsCorrelationMatrixDistance: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                    ).annotate({
                      description: 'The computed distance between the two correlation matrices',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Correlation Matrix Distance',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the effective rank of an asset correlation matrix.\n\nReferences\n* [Olivier Roy and Martin Vetterli, The effective rank: A measure of effective dimensionality, 15th European Signal Processing Conference, 2007](https://ieeexplore.ieee.org/document/7098875)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed effective rank',
                  value: { assetsCorrelationMatrixEffectiveRank: 2 },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsCorrelationMatrixEffectiveRank: Schema.Array(
                      Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description: 'The effective rank of the asset correlation matrix',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Correlation Matrix Effective Rank',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the informativeness of an asset correlation matrix, using one of the following distance metrics:\n* Euclidean distance (default), which is the distance induced by [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm)\n* Correlation matrix distance, defined in the second reference, which corresponds to [the cosine distance](https://en.wikipedia.org/wiki/Cosine_similarity) between the two vectorized asset correlation matrices\n* Bures distance, defined in the third reference\n\n References\n * [Austin J. Brockmeier and Tingting Mu and Sophia Ananiadou and John Y. Goulermas, Quantifying the Informativeness of Similarity Measurements, Journal of Machine Learning Research, 2017](http://jmlr.org/papers/v18/16-296.html)\n * [M. Herdin, N. Czink, H. Ozcelik and E. Bonek, Correlation matrix distance, a meaningful measure for evaluation of non-stationary MIMO channels, 2005 IEEE 61st Vehicular Technology Conference, 2005, pp. 136-140 Vol. 1](https://ieeexplore.ieee.org/document/1543265)\n * [Rajendra Bhatia, Tanvi Jain, Yongdo Lim, On the Bures–Wasserstein distance between positive definite matrices, Expositiones Mathematicae, Volume 37, Issue 2, 2019](https://www.sciencedirect.com/science/article/pii/S0723086918300021)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed informativeness',
                  value: { assetsCorrelationMatrixInformativeness: 0.020539611658192996 },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsCorrelationMatrixInformativeness: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                    ).annotate({
                      description: 'The informativeness of the asset correlation matrix',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Correlation Matrix Informativeness',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the _closest_ - in terms of [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm) - asset correlation matrix to an approximate asset correlation matrix, optionally keeping a selected number of correlations fixed.\n\nReferences\n* [Nicholas J. Higham, Computing the Nearest Correlation Matrix—A Problem from Finance, IMA J. Numer. Anal. 22, 329–343, 2002.](http://www.maths.manchester.ac.uk/~higham/narep/narep369.pdf)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Nearest correlation matrix': {
                  description: 'Computed nearest correlation matrix',
                  value: {
                    assetsCorrelationMatrix: [
                      [1, 0.7606306078350177, 0.15733356650676536],
                      [0.7606306078350177, 1, 0.7606306078350177],
                      [0.15733356650676536, 0.7606306078350177, 1],
                    ],
                  },
                },
                'Nearest correlation matrix with fixed a correlation': {
                  description:
                    'Computed nearest correlation matrix keeping one correlation coefficient fixed',
                  value: {
                    assetsCorrelationMatrix: [
                      [1, 0.4314569968899409, 0.7974943959465133],
                      [0.4314569968899409, 1, -0.2],
                      [0.7974943959465133, -0.2, 1],
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Nearest Correlation Matrix',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Generate an asset correlation matrix uniformly at random over the space of positive definite correlation matrices.\n\nReferences\n* [Joe, H., Generating random correlation matrices based on partial correlations. Journal of Multivariate Analysis, 2006, 97, 2177-2189](https://www.sciencedirect.com/science/article/pii/S0047259X05000886)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed random correlation matrix',
                  value: {
                    assetsCorrelationMatrix: [
                      [1, 0.7606306078350177, 0.15733356650676536],
                      [0.7606306078350177, 1, 0.7606306078350177],
                      [0.15733356650676536, 0.7606306078350177, 1],
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Random Correlation Matrix',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute an asset correlation matrix as a convex linear combination of an asset correlation matrix and a target correlation matrix, the target correlation matrix being either:  \n * An equicorrelation matrix made of 1\n * An equicorrelation matrix made of 0\n * An equicorrelation matrix made of -1/(n-1), with n the number of assets\n * A provided correlation matrix\n \n References\n * [Steiner, Andreas, Manipulating Valid Correlation Matrices](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1878165)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Shrinkage: {
                  description: 'Shrunk correlation matrix',
                  value: {
                    assetsCorrelationMatrix: [
                      [1, 0.75, 0.95],
                      [0.75, 1, 0.85],
                      [0.95, 0.85, 1],
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Correlation Matrix Shrinkage',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the theory-implied asset correlation matrix associated with:\n* A hierarchical classification of a universe of assets\n* An asset correlation matrix\n\nReferences\n* [Lopez de Prado, Marcos Estimation of Theory-Implied Correlation Matrices (November 9, 2019)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3484152)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed theory-implied asset correlation matrix',
                  value: {
                    assetsCorrelationMatrix: [
                      [1, -0.00034999999999985043],
                      [-0.00034999999999985043, 1],
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Theory-Implied Correlation Matrix',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Validate whether a matrix is an asset correlation matrix.\n\nReferences\n* [Wikipedia, Correlation and Dependence](https://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Valid correlation matrix',
                  value: { message: 'valid correlation matrix' },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.Literals([
                      'valid correlation matrix',
                      'invalid correlation matrix - non symmetric matrix',
                      'invalid correlation matrix - non positive diagonal elements',
                      'invalid correlation matrix - non positive semi-definite matrix',
                    ]).annotate({
                      description: 'Indicates whether the matrix is a valid correlation matrix',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Correlation Matrix Validation',
      tags: ['Assets / Correlation Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the covariance matrix of assets from either:  \n* The asset correlation matrix and their volatilities (i.e., standard deviations)\n* The asset correlation matrix and their variances\n* The asset returns\n\nReferences\n* [Wikipedia, Covariance Matrix](https://en.wikipedia.org/wiki/Covariance_matrix)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'From correlation matrix and standard deviations': {
                  description: 'Computed covariance matrix',
                  value: {
                    assetsCovarianceMatrix: [
                      [0.010000000000000002, -0.0025000000000000005],
                      [-0.0025000000000000005, 0.0025000000000000005],
                    ],
                  },
                },
                'From correlation matrix and variances': {
                  description: 'Computed covariance matrix',
                  value: {
                    assetsCovarianceMatrix: [
                      [0.010000000000000002, -0.0025000000000000005],
                      [-0.0025000000000000005, 0.0025000000000000005],
                    ],
                  },
                },
                'From returns': {
                  description: 'Computed covariance matrix',
                  value: {
                    assetsCovarianceMatrix: [
                      [0.00035, 0.00035],
                      [0.00035, 0.00035],
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Covariance Matrix',
      tags: ['Assets / Covariance Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the effective rank of an asset covariance matrix.\n\nReferences\n* [Olivier Roy and Martin Vetterli, The effective rank: A measure of effective dimensionality, 15th European Signal Processing Conference, 2007](https://ieeexplore.ieee.org/document/7098875)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed effective rank',
                  value: { assetsCovarianceMatrixEffectiveRank: 1 },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsCovarianceMatrixEffectiveRank: Schema.Array(
                      Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description: 'The effective rank of the asset covariance matrix',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Covariance Matrix Effective Rank',
      tags: ['Assets / Covariance Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute an exponentially weighted covariance matrix of assets returns.\n\nReferences\n* [RiskMetrics Group. Longerstaey, J. (1996). RiskMetrics technical document, Technical Report fourth edition](https://www.msci.com/documents/10199/5915b101-4206-4ba0-aee2-3449d5c7e95a)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed exponentially weighted covariance matrix',
                  value: {
                    assetsCovarianceMatrix: [
                      [0.000019583333333333333, -0.000039166666666666665],
                      [-0.000039166666666666665, 0.00007833333333333333],
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assetsCovarianceMatrix: Schema.Array(
                      Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
                    )
                      .check(Schema.isMinLength(2))
                      .annotate({
                        description:
                          'assetsCovarianceMatrix[i][j] is the sample covariance between the asset i returns and the asset j returns',
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Exponentially Weighted Covariance Matrix',
      tags: ['Assets / Covariance Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Validate whether a matrix is a covariance matrix.\n\nReferences\n* [Wikipedia, Covariance Matrix](https://en.wikipedia.org/wiki/Covariance_matrix)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Valid covariance matrix',
                  value: { message: 'valid covariance matrix' },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.Literals([
                      'valid covariance matrix',
                      'invalid covariance matrix - non symmetric matrix',
                      'invalid covariance matrix - non positive diagonal elements',
                      'invalid covariance matrix - non positive semi-definite matrix',
                    ]).annotate({
                      description: 'Indicates whether the matrix is a valid covariance matrix',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Covariance Matrix Validation',
      tags: ['Assets / Covariance Matrix'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the kurtosis of one or several asset(s), from the asset returns.\n\nReferences\n* [Wikipedia, Kurtosis](https://en.wikipedia.org/wiki/Kurtosis)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed kurtosis of 1 assetx',
                  value: { assets: [{ assetKurtosis: 2 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assets: Schema.Array(
                      Schema.Struct({
                        assetKurtosis: Schema.Number.annotate({
                          description: 'The kurtosis of the asset',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Kurtosis',
      tags: ['Assets / Kurtosis'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the backward-adjusted prices of one or several asset(s) for one or several date(s) from:\n* Unadjusted prices\n* Capital distributions, like stock dividends\n* Splits, like stock splits\n\nThe adjustment base date is chosen to be the last date for which unadjusted prices are available, which implies that:\n* The price on the last date for which unadjusted prices are available is left unadjusted\n* The price on any other date is adjusted based on the capital distributions and the splits which occurred between this date and the last date for which unadjusted prices are available\n\nReferences\n* [Center for Research in Security Prices](https://www.crsp.org/products/documentation/crsp-calculations)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Illustrate the 1-to-5 TSLA stock split which took place on August 31, 2020',
                  value: {
                    assets: [
                      {
                        assetAdjustedPrices: [
                          {
                            date: '2020-09-01',
                            fullyAdjustedClose: 475.05,
                            splitAdjustedClose: 475.05,
                          },
                          {
                            date: '2020-08-31',
                            fullyAdjustedClose: 498.32,
                            splitAdjustedClose: 498.32,
                          },
                          {
                            date: '2020-08-28',
                            fullyAdjustedClose: 442.68,
                            splitAdjustedClose: 442.68,
                          },
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assets: Schema.Array(
                      Schema.Struct({
                        assetAdjustedPrices: Schema.Array(
                          Schema.Struct({
                            date: Schema.String.annotate({
                              description:
                                'The date corresponding to the date t in format YYYY-MM-DD',
                            }),
                            dividendAdjustedClose: Schema.optionalKey(
                              Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                                description:
                                  'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                              }),
                            ),
                            fullyAdjustedClose: Schema.Number.check(
                              Schema.isGreaterThan(0),
                            ).annotate({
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Adjusted Prices',
      tags: ['Assets / Prices'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the forward-adjusted prices of one or several asset(s) for one or several date(s) from:\n* Unadjusted prices\n* Capital distributions, like stock dividends\n* Splits, like stock splits\n\nThe adjustment base date is chosen to be the first date for which unadjusted prices are available, which implies that:\n* The price on the first date for which unadjusted prices are available is left unadjusted\n* The price on any other date is adjusted based on the capital distributions and the splits which occurred between this date and the first date for which unadjusted prices are available\n\nReferences\n* [Center for Research in Security Prices](https://www.crsp.org/products/documentation/crsp-calculations)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Illustrate the 1-to-5 TSLA stock split which took place on August 31, 2020',
                  value: {
                    assets: [
                      {
                        assetAdjustedPrices: [
                          {
                            date: '2020-08-28',
                            fullyAdjustedClose: 2213.4,
                            splitAdjustedClose: 2213.4,
                          },
                          {
                            date: '2020-08-31',
                            fullyAdjustedClose: 2491.6,
                            splitAdjustedClose: 2491.6,
                          },
                          {
                            date: '2020-09-01',
                            fullyAdjustedClose: 2375.25,
                            splitAdjustedClose: 2375.25,
                          },
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assets: Schema.Array(
                      Schema.Struct({
                        assetAdjustedPrices: Schema.Array(
                          Schema.Struct({
                            date: Schema.String.annotate({
                              description:
                                'The date corresponding to the date t in format YYYY-MM-DD',
                            }),
                            dividendAdjustedClose: Schema.optionalKey(
                              Schema.Number.check(Schema.isGreaterThan(0)).annotate({
                                description:
                                  'The dividend(s) adjusted close price of the asset at the date t, only present if dividend(s) information are provided',
                              }),
                            ),
                            fullyAdjustedClose: Schema.Number.check(
                              Schema.isGreaterThan(0),
                            ).annotate({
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Forward-Adjusted Prices',
      tags: ['Assets / Prices'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the arithmetic return(s) of one or several asset(s) for one or several time period(s).\n\nReferences\n* [Wikipedia, Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Return)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Computed an arithmetic return of 100% for the first asset and arithmetic returns of respectively 50% and 100% for the second asset',
                  value: { assets: [{ assetReturns: [1] }, { assetReturns: [0.5, 1] }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Arithmetic Returns',
      tags: ['Assets / Returns'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the arithmetic average of the return(s) of one or several asset(s).\n\nReferences\n* [Wikipedia, Arithmetic Average Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Arithmetic_average_rate_of_return)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Computed average arithmetic return of 2.5% for the first asset, and average arithmetic return of 0% for the second asset',
                  value: { assets: [{ assetAverageReturn: 0.025 }, { assetAverageReturn: 0 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Arithmetic Average Return',
      tags: ['Assets / Returns'],
    }),
    validator(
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
    describeRoute({
      description:
        'Simulate the return(s) of one or several asset(s) for one or several time period(s) using a bootstrap method.\n\nReferences\n* [Efron, B. (1979), Bootstrap methods: Another look at the jackknife, The Annals of Statistics 7, 1-26](https://projecteuclid.org/journals/annals-of-statistics/volume-7/issue-1/Bootstrap-Methods-Another-Look-at-the-Jackknife/10.1214/aos/1176344552.full)\n* [Politis, D. N. and Romano, J. P., A circular block resampling procedure for stationary data, in R. Lepage and L. Billard, eds, Exploring the Limits of Bootstrap, Wiley, New York, pp. 263-270](https://statistics.stanford.edu/technical-reports/circular-block-resampling-procedure-stationary-data)\n* [Politis, D. N. and Romano, J. P., The stationary bootstrap, Journal of the American Statistical Association 89, 1303-1313](https://www.jstor.org/stable/2290993)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description:
                    'Results of 1 simulation of returns for 2 assets and for 2 time periods',
                  value: {
                    simulations: [
                      { assets: [{ assetReturns: [0.01, 0.02] }, { assetReturns: [0.01, -0.02] }] },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bootstrap',
      tags: ['Assets / Returns Simulation'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the skewness of one or several asset(s), from the asset returns.\n\nReferences\n* [Wikipedia, Skewness](https://en.wikipedia.org/wiki/Skewness)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Example: {
                  description: 'Computed skewness of 1 assetx',
                  value: { assets: [{ assetSkewness: -0.6872431934890911 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assets: Schema.Array(
                      Schema.Struct({
                        assetSkewness: Schema.Number.annotate({
                          description: 'The skewness of the asset',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Skewness',
      tags: ['Assets / Skewness'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the variance of one or several asset(s) from either:  \n* The asset returns\n* The asset covariance matrix\n* The asset volatility(ies)\n\nReferences\n* [Wikipedia, Variance](https://en.wikipedia.org/wiki/Variance)        \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'From covariance matrix': {
                  description: 'Computed variance of 2 assets',
                  value: { assets: [{ assetVariance: 0.01 }, { assetVariance: 0.0025 }] },
                },
                'From returns': {
                  description: 'Computed variance of 2 assets',
                  value: { assets: [{ assetVariance: 0.00035 }, { assetVariance: 0.00035 }] },
                },
                'From volatilities': {
                  description: 'Computed variance of 2 assets',
                  value: {
                    assets: [
                      { assetVariance: 0.010000000000000002 },
                      { assetVariance: 0.0025000000000000005 },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assets: Schema.Array(
                      Schema.Struct({
                        assetVariance: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({ description: 'The variance of the asset' }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Variance',
      tags: ['Assets / Variance'],
    }),
    validator(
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
    describeRoute({
      description:
        'Compute the volatility (i.e., standard deviation) of one or several asset(s) from either:  \n* The asset returns\n* The asset covariance matrix\n* The asset variance(s)\n\nReferences\n* [Wikipedia, Standard Deviation](https://en.wikipedia.org/wiki/Standard_deviation)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'From covariance matrix': {
                  description: 'Computed volatility of 2 assets',
                  value: { assets: [{ assetVolatility: 0.1 }, { assetVolatility: 0.05 }] },
                },
                'From returns': {
                  description: 'Computed volatility of 2 assets',
                  value: {
                    assets: [
                      { assetVolatility: 0.01870828693386971 },
                      { assetVolatility: 0.01870828693386971 },
                    ],
                  },
                },
                'From variances': {
                  description: 'Computed volatility of 2 assets',
                  value: { assets: [{ assetVolatility: 0.1 }, { assetVolatility: 0.05 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    assets: Schema.Array(
                      Schema.Struct({
                        assetVolatility: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({ description: 'The volatility of the asset' }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Volatility',
      tags: ['Assets / Volatility'],
    }),
    validator(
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
