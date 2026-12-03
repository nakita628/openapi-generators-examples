import { Hono } from 'hono'
import {
  postPortfolioAnalysisAlphaHandler,
  postPortfolioAnalysisBetaHandler,
  postPortfolioAnalysisConditionalValueAtRiskHandler,
  postPortfolioAnalysisContributionsReturnHandler,
  postPortfolioAnalysisContributionsRiskHandler,
  postPortfolioAnalysisCorrelationSpectrumHandler,
  postPortfolioAnalysisDiversificationRatioHandler,
  postPortfolioAnalysisDrawdownsHandler,
  postPortfolioAnalysisEffectiveNumberOfBetsHandler,
  postPortfolioAnalysisFactorsExposuresHandler,
  postPortfolioAnalysisMeanVarianceEfficientFrontierHandler,
  postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierHandler,
  postPortfolioAnalysisReturnHandler,
  postPortfolioAnalysisReturnsAverageHandler,
  postPortfolioAnalysisSharpeRatioHandler,
  postPortfolioAnalysisSharpeRatioBiasAdjustedHandler,
  postPortfolioAnalysisSharpeRatioConfidenceIntervalHandler,
  postPortfolioAnalysisSharpeRatioProbabilisticHandler,
  postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthHandler,
  postPortfolioAnalysisTrackingErrorHandler,
  postPortfolioAnalysisUlcerIndexHandler,
  postPortfolioAnalysisUlcerPerformanceIndexHandler,
  postPortfolioAnalysisValueAtRiskHandler,
  postPortfolioAnalysisVolatilityHandler,
  postPortfolioConstructionInvestableHandler,
  postPortfolioConstructionMimickingHandler,
  postPortfolioConstructionRandomHandler,
  postPortfolioOptimizationEqualRiskContributionsHandler,
  postPortfolioOptimizationEqualSharpeRatioContributionsHandler,
  postPortfolioOptimizationEqualVolatilityWeightedHandler,
  postPortfolioOptimizationEqualWeightedHandler,
  postPortfolioOptimizationHierarchicalRiskParityHandler,
  postPortfolioOptimizationHierarchicalRiskParityClusteringBasedHandler,
  postPortfolioOptimizationInverseVarianceWeightedHandler,
  postPortfolioOptimizationInverseVolatilityWeightedHandler,
  postPortfolioOptimizationMarketCapitalizationWeightedHandler,
  postPortfolioOptimizationMaximumDecorrelationHandler,
  postPortfolioOptimizationMaximumReturnHandler,
  postPortfolioOptimizationMaximumReturnDiversifiedHandler,
  postPortfolioOptimizationMaximumReturnSubsetResamplingBasedHandler,
  postPortfolioOptimizationMaximumSharpeRatioHandler,
  postPortfolioOptimizationMaximumSharpeRatioDiversifiedHandler,
  postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedHandler,
  postPortfolioOptimizationMaximumUlcerPerformanceIndexHandler,
  postPortfolioOptimizationMeanVarianceEfficientHandler,
  postPortfolioOptimizationMeanVarianceEfficientDiversifiedHandler,
  postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedHandler,
  postPortfolioOptimizationMinimumCorrelationHandler,
  postPortfolioOptimizationMinimumUlcerIndexHandler,
  postPortfolioOptimizationMinimumVarianceHandler,
  postPortfolioOptimizationMinimumVarianceDiversifiedHandler,
  postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedHandler,
  postPortfolioOptimizationMostDiversifiedHandler,
  postPortfolioSimulationRebalancingDriftWeightHandler,
  postPortfolioSimulationRebalancingFixedWeightHandler,
  postPortfolioSimulationRebalancingRandomWeightHandler,
} from '../routes'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio/analysis/alpha',
    postPortfolioAnalysisAlphaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/beta',
    postPortfolioAnalysisBetaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/conditional-value-at-risk',
    postPortfolioAnalysisConditionalValueAtRiskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/contributions/return',
    postPortfolioAnalysisContributionsReturnHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/contributions/risk',
    postPortfolioAnalysisContributionsRiskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/correlation-spectrum',
    postPortfolioAnalysisCorrelationSpectrumHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/diversification-ratio',
    postPortfolioAnalysisDiversificationRatioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/drawdowns',
    postPortfolioAnalysisDrawdownsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/effective-number-of-bets',
    postPortfolioAnalysisEffectiveNumberOfBetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/factors/exposures',
    postPortfolioAnalysisFactorsExposuresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/mean-variance/efficient-frontier',
    postPortfolioAnalysisMeanVarianceEfficientFrontierHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/mean-variance/minimum-variance-frontier',
    postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/return',
    postPortfolioAnalysisReturnHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/returns/average',
    postPortfolioAnalysisReturnsAverageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/sharpe-ratio',
    postPortfolioAnalysisSharpeRatioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/bias-adjusted',
    postPortfolioAnalysisSharpeRatioBiasAdjustedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/confidence-interval',
    postPortfolioAnalysisSharpeRatioConfidenceIntervalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic',
    postPortfolioAnalysisSharpeRatioProbabilisticHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/portfolio/analysis/tracking-error',
    postPortfolioAnalysisTrackingErrorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/ulcer-index',
    postPortfolioAnalysisUlcerIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/ulcer-performance-index',
    postPortfolioAnalysisUlcerPerformanceIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/value-at-risk',
    postPortfolioAnalysisValueAtRiskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/analysis/volatility',
    postPortfolioAnalysisVolatilityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/construction/investable',
    postPortfolioConstructionInvestableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/construction/mimicking',
    postPortfolioConstructionMimickingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/construction/random',
    postPortfolioConstructionRandomHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/equal-risk-contributions',
    postPortfolioOptimizationEqualRiskContributionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/equal-sharpe-ratio-contributions',
    postPortfolioOptimizationEqualSharpeRatioContributionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/equal-volatility-weighted',
    postPortfolioOptimizationEqualVolatilityWeightedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/equal-weighted',
    postPortfolioOptimizationEqualWeightedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity',
    postPortfolioOptimizationHierarchicalRiskParityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/hierarchical-risk-parity/clustering-based',
    postPortfolioOptimizationHierarchicalRiskParityClusteringBasedHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/portfolio/optimization/inverse-variance-weighted',
    postPortfolioOptimizationInverseVarianceWeightedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/inverse-volatility-weighted',
    postPortfolioOptimizationInverseVolatilityWeightedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/market-capitalization-weighted',
    postPortfolioOptimizationMarketCapitalizationWeightedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/maximum-decorrelation',
    postPortfolioOptimizationMaximumDecorrelationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/maximum-return',
    postPortfolioOptimizationMaximumReturnHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/maximum-return/diversified',
    postPortfolioOptimizationMaximumReturnDiversifiedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/maximum-return/subset-resampling-based',
    postPortfolioOptimizationMaximumReturnSubsetResamplingBasedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio',
    postPortfolioOptimizationMaximumSharpeRatioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/diversified',
    postPortfolioOptimizationMaximumSharpeRatioDiversifiedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based',
    postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/portfolio/optimization/maximum-ulcer-performance-index',
    postPortfolioOptimizationMaximumUlcerPerformanceIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient',
    postPortfolioOptimizationMeanVarianceEfficientHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient/diversified',
    postPortfolioOptimizationMeanVarianceEfficientDiversifiedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/mean-variance-efficient/subset-resampling-based',
    postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/portfolio/optimization/minimum-correlation',
    postPortfolioOptimizationMinimumCorrelationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/minimum-ulcer-index',
    postPortfolioOptimizationMinimumUlcerIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/minimum-variance',
    postPortfolioOptimizationMinimumVarianceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/minimum-variance/diversified',
    postPortfolioOptimizationMinimumVarianceDiversifiedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/minimum-variance/subset-resampling-based',
    postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/optimization/most-diversified',
    postPortfolioOptimizationMostDiversifiedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/simulation/rebalancing/drift-weight',
    postPortfolioSimulationRebalancingDriftWeightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/simulation/rebalancing/fixed-weight',
    postPortfolioSimulationRebalancingFixedWeightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/simulation/rebalancing/random-weight',
    postPortfolioSimulationRebalancingRandomWeightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
