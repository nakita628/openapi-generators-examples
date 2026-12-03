import { Hono } from 'hono'
import {
  postAssetsAnalysisAbsorptionRatioHandler,
  postAssetsAnalysisTurbulenceIndexHandler,
  postAssetsCorrelationMatrixHandler,
  postAssetsCorrelationMatrixBoundsHandler,
  postAssetsCorrelationMatrixDenoisedHandler,
  postAssetsCorrelationMatrixDistanceHandler,
  postAssetsCorrelationMatrixEffectiveRankHandler,
  postAssetsCorrelationMatrixInformativenessHandler,
  postAssetsCorrelationMatrixNearestHandler,
  postAssetsCorrelationMatrixRandomHandler,
  postAssetsCorrelationMatrixShrinkageHandler,
  postAssetsCorrelationMatrixTheoryImpliedHandler,
  postAssetsCorrelationMatrixValidationHandler,
  postAssetsCovarianceMatrixHandler,
  postAssetsCovarianceMatrixEffectiveRankHandler,
  postAssetsCovarianceMatrixExponentiallyWeightedHandler,
  postAssetsCovarianceMatrixValidationHandler,
  postAssetsKurtosisHandler,
  postAssetsPricesAdjustedHandler,
  postAssetsPricesAdjustedForwardHandler,
  postAssetsReturnsHandler,
  postAssetsReturnsAverageHandler,
  postAssetsReturnsSimulationBootstrapHandler,
  postAssetsSkewnessHandler,
  postAssetsVarianceHandler,
  postAssetsVolatilityHandler,
} from '../routes'

export const assetsHandler = new Hono()
  .post(
    '/assets/analysis/absorption-ratio',
    postAssetsAnalysisAbsorptionRatioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/analysis/turbulence-index',
    postAssetsAnalysisTurbulenceIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix',
    postAssetsCorrelationMatrixHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/bounds',
    postAssetsCorrelationMatrixBoundsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/denoised',
    postAssetsCorrelationMatrixDenoisedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/distance',
    postAssetsCorrelationMatrixDistanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/effective-rank',
    postAssetsCorrelationMatrixEffectiveRankHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/informativeness',
    postAssetsCorrelationMatrixInformativenessHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/nearest',
    postAssetsCorrelationMatrixNearestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/random',
    postAssetsCorrelationMatrixRandomHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/shrinkage',
    postAssetsCorrelationMatrixShrinkageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/theory-implied',
    postAssetsCorrelationMatrixTheoryImpliedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/correlation/matrix/validation',
    postAssetsCorrelationMatrixValidationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/covariance/matrix',
    postAssetsCovarianceMatrixHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/covariance/matrix/effective-rank',
    postAssetsCovarianceMatrixEffectiveRankHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/covariance/matrix/exponentially-weighted',
    postAssetsCovarianceMatrixExponentiallyWeightedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/covariance/matrix/validation',
    postAssetsCovarianceMatrixValidationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/kurtosis',
    postAssetsKurtosisHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/prices/adjusted',
    postAssetsPricesAdjustedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/prices/adjusted/forward',
    postAssetsPricesAdjustedForwardHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/returns',
    postAssetsReturnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/returns/average',
    postAssetsReturnsAverageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/returns/simulation/bootstrap',
    postAssetsReturnsSimulationBootstrapHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/skewness',
    postAssetsSkewnessHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/variance',
    postAssetsVarianceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/volatility',
    postAssetsVolatilityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
