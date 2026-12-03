import { Elysia } from 'elysia'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .post('/assets/analysis/absorption-ratio', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsAnalysisAbsorptionRatioBody,
    response: { 200: AssetsModel.postAssetsAnalysisAbsorptionRatioResponse200 },
    detail: {
      tags: ['Assets / Analysis'],
      summary: 'Absorption Ratio',
      description:
        'Compute the absorption ratio associated to a universe of assets.\n\nReferences\n* [Mark Kritzman, Yuanzhen Li, Sebastien Page and Roberto Rigobon, Principal Components as a Measure of Systemic Risk, The Journal of Portfolio Management Summer 2011, 37 (4) 112-126](https://jpm.pm-research.com/content/37/4/112)\n',
      operationId: 'postAssetsAnalysisAbsorptionRatio',
    },
  })
  .post('/assets/analysis/turbulence-index', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsAnalysisTurbulenceIndexBody,
    response: { 200: AssetsModel.postAssetsAnalysisTurbulenceIndexResponse200 },
    detail: {
      tags: ['Assets / Analysis'],
      summary: 'Turbulence Index',
      description:
        'Compute the turbulence index associated to a universe of assets.\n\nReferences\n* [M. Kritzman, Y. Li, Skulls, Financial Turbulence, and Risk Management,Financial Analysts Journal, Volume 66, Number 5, Pages 30-41, Year 2010](https://www.tandfonline.com/doi/abs/10.2469/faj.v66.n5.3)\n* [Kinlaw, W., Turkington, D. Correlation surprise. J Asset Manag 14, 385–399 (2013)](https://link.springer.com/article/10.1057/jam.2013.27)\n',
      operationId: 'postAssetsAnalysisTurbulenceIndex',
    },
  })
  .post('/assets/correlation/matrix', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Correlation Matrix',
      description:
        'Compute the Pearson asset correlation matrix from either:  \n* The asset returns\n* The asset covariance matrix\n\nReferences\n* [Wikipedia, Correlation and Dependence](https://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices)\n',
      operationId: 'postAssetsCorrelationMatrix',
    },
  })
  .post('/assets/correlation/matrix/bounds', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixBoundsBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixBoundsResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Correlation Matrix Bounds',
      description:
        'Compute the lower bounds and the upper bounds of an asset correlation matrix associated to a given group of assets.\n \n References\n * [Kawee Numpacharoen & Kornkanok Bunwong (2013) Boundaries of Correlation Adjustment with Applications to Financial Risk Management, Applied Mathematical Finance, 20:4, 403-414](http://dx.doi.org/10.1080/1350486X.2012.723517).\n',
      operationId: 'postAssetsCorrelationMatrixBounds',
    },
  })
  .post('/assets/correlation/matrix/denoised', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixDenoisedBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixDenoisedResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Denoised Correlation Matrix',
      description:
        'Compute a denoised asset correlation matrix, using one of the following methods:\n * The eigenvalues clipping method, described in the first reference, which is based on random matrix theory\n \n References\n * [Laurent Laloux, Pierre Cizeau, Jean-Philippe Bouchaud, and Marc Potters, Noise Dressing of Financial Correlation Matrices, Phys. Rev. Lett. 83, 1467](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.83.1467)\n',
      operationId: 'postAssetsCorrelationMatrixDenoised',
    },
  })
  .post('/assets/correlation/matrix/distance', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixDistanceBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixDistanceResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Correlation Matrix Distance',
      description:
        'Compute the distance between an asset correlation matrix and a reference correlation matrix, using one of the following distance metrics:\n* Euclidean distance (default), which is the distance induced by [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm)\n* Correlation matrix distance, defined in the first reference, which corresponds to [the cosine distance](https://en.wikipedia.org/wiki/Cosine_similarity) between the two vectorized asset correlation matrices\n* Bures distance, defined in the second reference\n\n References\n * [M. Herdin, N. Czink, H. Ozcelik and E. Bonek, Correlation matrix distance, a meaningful measure for evaluation of non-stationary MIMO channels, 2005 IEEE 61st Vehicular Technology Conference, 2005, pp. 136-140 Vol. 1](https://ieeexplore.ieee.org/document/1543265)\n * [Rajendra Bhatia, Tanvi Jain, Yongdo Lim, On the Bures–Wasserstein distance between positive definite matrices, Expositiones Mathematicae, Volume 37, Issue 2, 2019](https://www.sciencedirect.com/science/article/pii/S0723086918300021)\n',
      operationId: 'postAssetsCorrelationMatrixDistance',
    },
  })
  .post('/assets/correlation/matrix/effective-rank', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixEffectiveRankBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixEffectiveRankResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Correlation Matrix Effective Rank',
      description:
        'Compute the effective rank of an asset correlation matrix.\n\nReferences\n* [Olivier Roy and Martin Vetterli, The effective rank: A measure of effective dimensionality, 15th European Signal Processing Conference, 2007](https://ieeexplore.ieee.org/document/7098875)\n',
      operationId: 'postAssetsCorrelationMatrixEffectiveRank',
    },
  })
  .post('/assets/correlation/matrix/informativeness', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixInformativenessBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixInformativenessResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Correlation Matrix Informativeness',
      description:
        'Compute the informativeness of an asset correlation matrix, using one of the following distance metrics:\n* Euclidean distance (default), which is the distance induced by [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm)\n* Correlation matrix distance, defined in the second reference, which corresponds to [the cosine distance](https://en.wikipedia.org/wiki/Cosine_similarity) between the two vectorized asset correlation matrices\n* Bures distance, defined in the third reference\n\n References\n * [Austin J. Brockmeier and Tingting Mu and Sophia Ananiadou and John Y. Goulermas, Quantifying the Informativeness of Similarity Measurements, Journal of Machine Learning Research, 2017](http://jmlr.org/papers/v18/16-296.html)\n * [M. Herdin, N. Czink, H. Ozcelik and E. Bonek, Correlation matrix distance, a meaningful measure for evaluation of non-stationary MIMO channels, 2005 IEEE 61st Vehicular Technology Conference, 2005, pp. 136-140 Vol. 1](https://ieeexplore.ieee.org/document/1543265)\n * [Rajendra Bhatia, Tanvi Jain, Yongdo Lim, On the Bures–Wasserstein distance between positive definite matrices, Expositiones Mathematicae, Volume 37, Issue 2, 2019](https://www.sciencedirect.com/science/article/pii/S0723086918300021)\n',
      operationId: 'postAssetsCorrelationMatrixInformativeness',
    },
  })
  .post('/assets/correlation/matrix/nearest', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixNearestBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixNearestResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Nearest Correlation Matrix',
      description:
        'Compute the _closest_ - in terms of [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm) - asset correlation matrix to an approximate asset correlation matrix, optionally keeping a selected number of correlations fixed.\n\nReferences\n* [Nicholas J. Higham, Computing the Nearest Correlation Matrix—A Problem from Finance, IMA J. Numer. Anal. 22, 329–343, 2002.](http://www.maths.manchester.ac.uk/~higham/narep/narep369.pdf)\n',
      operationId: 'postAssetsCorrelationMatrixNearest',
    },
  })
  .post('/assets/correlation/matrix/random', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixRandomBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixRandomResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Random Correlation Matrix',
      description:
        'Generate an asset correlation matrix uniformly at random over the space of positive definite correlation matrices.\n\nReferences\n* [Joe, H., Generating random correlation matrices based on partial correlations. Journal of Multivariate Analysis, 2006, 97, 2177-2189](https://www.sciencedirect.com/science/article/pii/S0047259X05000886)\n',
      operationId: 'postAssetsCorrelationMatrixRandom',
    },
  })
  .post('/assets/correlation/matrix/shrinkage', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixShrinkageBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixShrinkageResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Correlation Matrix Shrinkage',
      description:
        'Compute an asset correlation matrix as a convex linear combination of an asset correlation matrix and a target correlation matrix, the target correlation matrix being either:  \n * An equicorrelation matrix made of 1\n * An equicorrelation matrix made of 0\n * An equicorrelation matrix made of -1/(n-1), with n the number of assets\n * A provided correlation matrix\n \n References\n * [Steiner, Andreas, Manipulating Valid Correlation Matrices](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1878165)\n',
      operationId: 'postAssetsCorrelationMatrixShrinkage',
    },
  })
  .post('/assets/correlation/matrix/theory-implied', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixTheoryImpliedBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixTheoryImpliedResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Theory-Implied Correlation Matrix',
      description:
        'Compute the theory-implied asset correlation matrix associated with:\n* A hierarchical classification of a universe of assets\n* An asset correlation matrix\n\nReferences\n* [Lopez de Prado, Marcos Estimation of Theory-Implied Correlation Matrices (November 9, 2019)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3484152)\n',
      operationId: 'postAssetsCorrelationMatrixTheoryImplied',
    },
  })
  .post('/assets/correlation/matrix/validation', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCorrelationMatrixValidationBody,
    response: { 200: AssetsModel.postAssetsCorrelationMatrixValidationResponse200 },
    detail: {
      tags: ['Assets / Correlation Matrix'],
      summary: 'Correlation Matrix Validation',
      description:
        'Validate whether a matrix is an asset correlation matrix.\n\nReferences\n* [Wikipedia, Correlation and Dependence](https://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices)\n',
      operationId: 'postAssetsCorrelationMatrixValidation',
    },
  })
  .post('/assets/covariance/matrix', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCovarianceMatrixBody,
    response: { 200: AssetsModel.postAssetsCovarianceMatrixResponse200 },
    detail: {
      tags: ['Assets / Covariance Matrix'],
      summary: 'Covariance Matrix',
      description:
        'Compute the covariance matrix of assets from either:  \n* The asset correlation matrix and their volatilities (i.e., standard deviations)\n* The asset correlation matrix and their variances\n* The asset returns\n\nReferences\n* [Wikipedia, Covariance Matrix](https://en.wikipedia.org/wiki/Covariance_matrix)\n',
      operationId: 'postAssetsCovarianceMatrix',
    },
  })
  .post('/assets/covariance/matrix/effective-rank', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCovarianceMatrixEffectiveRankBody,
    response: { 200: AssetsModel.postAssetsCovarianceMatrixEffectiveRankResponse200 },
    detail: {
      tags: ['Assets / Covariance Matrix'],
      summary: 'Covariance Matrix Effective Rank',
      description:
        'Compute the effective rank of an asset covariance matrix.\n\nReferences\n* [Olivier Roy and Martin Vetterli, The effective rank: A measure of effective dimensionality, 15th European Signal Processing Conference, 2007](https://ieeexplore.ieee.org/document/7098875)\n',
      operationId: 'postAssetsCovarianceMatrixEffectiveRank',
    },
  })
  .post('/assets/covariance/matrix/exponentially-weighted', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCovarianceMatrixExponentiallyWeightedBody,
    response: { 200: AssetsModel.postAssetsCovarianceMatrixExponentiallyWeightedResponse200 },
    detail: {
      tags: ['Assets / Covariance Matrix'],
      summary: 'Exponentially Weighted Covariance Matrix',
      description:
        'Compute an exponentially weighted covariance matrix of assets returns.\n\nReferences\n* [RiskMetrics Group. Longerstaey, J. (1996). RiskMetrics technical document, Technical Report fourth edition](https://www.msci.com/documents/10199/5915b101-4206-4ba0-aee2-3449d5c7e95a)\n',
      operationId: 'postAssetsCovarianceMatrixExponentiallyWeighted',
    },
  })
  .post('/assets/covariance/matrix/validation', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsCovarianceMatrixValidationBody,
    response: { 200: AssetsModel.postAssetsCovarianceMatrixValidationResponse200 },
    detail: {
      tags: ['Assets / Covariance Matrix'],
      summary: 'Covariance Matrix Validation',
      description:
        'Validate whether a matrix is a covariance matrix.\n\nReferences\n* [Wikipedia, Covariance Matrix](https://en.wikipedia.org/wiki/Covariance_matrix)\n',
      operationId: 'postAssetsCovarianceMatrixValidation',
    },
  })
  .post('/assets/kurtosis', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsKurtosisBody,
    response: { 200: AssetsModel.postAssetsKurtosisResponse200 },
    detail: {
      tags: ['Assets / Kurtosis'],
      summary: 'Kurtosis',
      description:
        'Compute the kurtosis of one or several asset(s), from the asset returns.\n\nReferences\n* [Wikipedia, Kurtosis](https://en.wikipedia.org/wiki/Kurtosis)\n',
      operationId: 'postAssetsKurtosis',
    },
  })
  .post('/assets/prices/adjusted', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsPricesAdjustedBody,
    response: { 200: AssetsModel.postAssetsPricesAdjustedResponse200 },
    detail: {
      tags: ['Assets / Prices'],
      summary: 'Adjusted Prices',
      description:
        'Compute the backward-adjusted prices of one or several asset(s) for one or several date(s) from:\n* Unadjusted prices\n* Capital distributions, like stock dividends\n* Splits, like stock splits\n\nThe adjustment base date is chosen to be the last date for which unadjusted prices are available, which implies that:\n* The price on the last date for which unadjusted prices are available is left unadjusted\n* The price on any other date is adjusted based on the capital distributions and the splits which occurred between this date and the last date for which unadjusted prices are available\n\nReferences\n* [Center for Research in Security Prices](https://www.crsp.org/products/documentation/crsp-calculations)\n',
      operationId: 'postAssetsPricesAdjusted',
    },
  })
  .post('/assets/prices/adjusted/forward', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsPricesAdjustedForwardBody,
    response: { 200: AssetsModel.postAssetsPricesAdjustedForwardResponse200 },
    detail: {
      tags: ['Assets / Prices'],
      summary: 'Forward-Adjusted Prices',
      description:
        'Compute the forward-adjusted prices of one or several asset(s) for one or several date(s) from:\n* Unadjusted prices\n* Capital distributions, like stock dividends\n* Splits, like stock splits\n\nThe adjustment base date is chosen to be the first date for which unadjusted prices are available, which implies that:\n* The price on the first date for which unadjusted prices are available is left unadjusted\n* The price on any other date is adjusted based on the capital distributions and the splits which occurred between this date and the first date for which unadjusted prices are available\n\nReferences\n* [Center for Research in Security Prices](https://www.crsp.org/products/documentation/crsp-calculations)\n',
      operationId: 'postAssetsPricesAdjustedForward',
    },
  })
  .post('/assets/returns', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsReturnsBody,
    response: { 200: AssetsModel.postAssetsReturnsResponse200 },
    detail: {
      tags: ['Assets / Returns'],
      summary: 'Arithmetic Returns',
      description:
        'Compute the arithmetic return(s) of one or several asset(s) for one or several time period(s).\n\nReferences\n* [Wikipedia, Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Return)\n',
      operationId: 'postAssetsReturns',
    },
  })
  .post('/assets/returns/average', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsReturnsAverageBody,
    response: { 200: AssetsModel.postAssetsReturnsAverageResponse200 },
    detail: {
      tags: ['Assets / Returns'],
      summary: 'Arithmetic Average Return',
      description:
        'Compute the arithmetic average of the return(s) of one or several asset(s).\n\nReferences\n* [Wikipedia, Arithmetic Average Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Arithmetic_average_rate_of_return)\n',
      operationId: 'postAssetsReturnsAverage',
    },
  })
  .post('/assets/returns/simulation/bootstrap', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsReturnsSimulationBootstrapBody,
    response: { 200: AssetsModel.postAssetsReturnsSimulationBootstrapResponse200 },
    detail: {
      tags: ['Assets / Returns Simulation'],
      summary: 'Bootstrap',
      description:
        'Simulate the return(s) of one or several asset(s) for one or several time period(s) using a bootstrap method.\n\nReferences\n* [Efron, B. (1979), Bootstrap methods: Another look at the jackknife, The Annals of Statistics 7, 1-26](https://projecteuclid.org/journals/annals-of-statistics/volume-7/issue-1/Bootstrap-Methods-Another-Look-at-the-Jackknife/10.1214/aos/1176344552.full)\n* [Politis, D. N. and Romano, J. P., A circular block resampling procedure for stationary data, in R. Lepage and L. Billard, eds, Exploring the Limits of Bootstrap, Wiley, New York, pp. 263-270](https://statistics.stanford.edu/technical-reports/circular-block-resampling-procedure-stationary-data)\n* [Politis, D. N. and Romano, J. P., The stationary bootstrap, Journal of the American Statistical Association 89, 1303-1313](https://www.jstor.org/stable/2290993)\n',
      operationId: 'postAssetsReturnsSimulationBootstrap',
    },
  })
  .post('/assets/skewness', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsSkewnessBody,
    response: { 200: AssetsModel.postAssetsSkewnessResponse200 },
    detail: {
      tags: ['Assets / Skewness'],
      summary: 'Skewness',
      description:
        'Compute the skewness of one or several asset(s), from the asset returns.\n\nReferences\n* [Wikipedia, Skewness](https://en.wikipedia.org/wiki/Skewness)\n',
      operationId: 'postAssetsSkewness',
    },
  })
  .post('/assets/variance', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsVarianceBody,
    response: { 200: AssetsModel.postAssetsVarianceResponse200 },
    detail: {
      tags: ['Assets / Variance'],
      summary: 'Variance',
      description:
        'Compute the variance of one or several asset(s) from either:  \n* The asset returns\n* The asset covariance matrix\n* The asset volatility(ies)\n\nReferences\n* [Wikipedia, Variance](https://en.wikipedia.org/wiki/Variance)        \n',
      operationId: 'postAssetsVariance',
    },
  })
  .post('/assets/volatility', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.postAssetsVolatilityBody,
    response: { 200: AssetsModel.postAssetsVolatilityResponse200 },
    detail: {
      tags: ['Assets / Volatility'],
      summary: 'Volatility',
      description:
        'Compute the volatility (i.e., standard deviation) of one or several asset(s) from either:  \n* The asset returns\n* The asset covariance matrix\n* The asset variance(s)\n\nReferences\n* [Wikipedia, Standard Deviation](https://en.wikipedia.org/wiki/Standard_deviation)\n',
      operationId: 'postAssetsVolatility',
    },
  })
