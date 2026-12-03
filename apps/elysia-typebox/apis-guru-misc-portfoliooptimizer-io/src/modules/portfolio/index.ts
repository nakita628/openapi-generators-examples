import { Elysia } from 'elysia'
import { PortfolioModel } from './model'

export const portfolio = new Elysia()
  .post('/portfolio/analysis/alpha', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisAlphaBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisAlphaResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Alpha',
      description:
        'Compute the Jensen’s alpha of one or several portfolio(s) in the Capital Asset Pricing Model (CAPM).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution  \n',
      operationId: 'postPortfolioAnalysisAlpha',
    },
  })
  .post('/portfolio/analysis/beta', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisBetaBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisBetaResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Beta',
      description:
        'Compute the beta of one or several portfolio(s) in the Capital Asset Pricing Model (CAPM).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution  \n',
      operationId: 'postPortfolioAnalysisBeta',
    },
  })
  .post('/portfolio/analysis/conditional-value-at-risk', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisConditionalValueAtRiskBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisConditionalValueAtRiskResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Conditional Value At Risk',
      description:
        'Compute the conditional value at risk of one or several portfolio(s) from portfolio values.\n\nReferences\n* [Wikipedia, Value at risk](https://en.wikipedia.org/wiki/Value_at_risk)\n* [Acerbi, C. and Tasche, D. (2002), Expected Shortfall: A Natural Coherent Alternative to Value at Risk. Economic Notes, 31: 379-388](https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0300.00091)\n',
      operationId: 'postPortfolioAnalysisConditionalValueAtRisk',
    },
  })
  .post('/portfolio/analysis/contributions/return', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisContributionsReturnBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisContributionsReturnResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Return Contributions',
      description:
        'Perform a return contribution analysis of one or several portfolio(s), optionally using groups of assets.\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n',
      operationId: 'postPortfolioAnalysisContributionsReturn',
    },
  })
  .post('/portfolio/analysis/contributions/risk', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisContributionsRiskBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisContributionsRiskResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Risk Contributions',
      description:
        'Perform a risk contribution analysis of one or several portfolio(s), optionally using groups of assets.\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n',
      operationId: 'postPortfolioAnalysisContributionsRisk',
    },
  })
  .post('/portfolio/analysis/correlation-spectrum', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisCorrelationSpectrumBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisCorrelationSpectrumResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Correlation Spectrum',
      description:
        'Compute the correlation spectrum of one or several portfolio(s).\n\nReferences\n* [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
      operationId: 'postPortfolioAnalysisCorrelationSpectrum',
    },
  })
  .post('/portfolio/analysis/diversification-ratio', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisDiversificationRatioBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisDiversificationRatioResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Diversification Ratio',
      description:
        'Compute the diversification ratio of one or several portfolio(s).\n\nReferences\n* [Yves Choueifaty and Yves Coignard, Toward Maximum Diversification, The Journal of Portfolio Management Fall 2008, 35 (1) 40-51](https://doi.org/10.3905/JPM.2008.35.1.40)\n* [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
      operationId: 'postPortfolioAnalysisDiversificationRatio',
    },
  })
  .post('/portfolio/analysis/drawdowns', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisDrawdownsBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisDrawdownsResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Drawdowns',
      description:
        'Compute the drawdown function - also called the underwater equity curve -, as well as the worst 10 drawdowns of one or several portfolio(s).\n\nReferences\n* [Wikipedia, Drawdown](https://en.wikipedia.org/wiki/Drawdown_(economics))        \n',
      operationId: 'postPortfolioAnalysisDrawdowns',
    },
  })
  .post('/portfolio/analysis/effective-number-of-bets', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisEffectiveNumberOfBetsBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisEffectiveNumberOfBetsResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Effective Number of Bets',
      description:
        'Compute the effective number of bets of one or several portfolio(s).\n\nReferences\n* [Meucci, Attilio and Santangelo, Alberto and Deguest, Romain, Risk Budgeting and Diversification Based on Optimized Uncorrelated Factors (November 10, 2015)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2276632)\n',
      operationId: 'postPortfolioAnalysisEffectiveNumberOfBets',
    },
  })
  .post('/portfolio/analysis/factors/exposures', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisFactorsExposuresBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisFactorsExposuresResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Factor Exposures',
      description:
        'Compute the exposures of one or several portfolio(s) to a set of factors, using a returns-based linear regression analysis.\n\nReferences\n* [Measuring Factor Exposures: Uses and Abuses, Ronen Israel and Adrienne Ross, The Journal of Alternative Investments Summer 2017, 20 (1) 10-25](https://jai.pm-research.com/content/20/1/10.short) \n',
      operationId: 'postPortfolioAnalysisFactorsExposures',
    },
  })
  .post('/portfolio/analysis/mean-variance/efficient-frontier', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisMeanVarianceEfficientFrontierBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisMeanVarianceEfficientFrontierResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Mean-Variance Efficient Frontier',
      description:
        'Compute the discretized mean-variance efficient frontier associated to a list of assets, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraint\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioAnalysisMeanVarianceEfficientFrontier',
    },
  })
  .post('/portfolio/analysis/mean-variance/minimum-variance-frontier', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierBody,
    response: {
      200: PortfolioModel.postPortfolioAnalysisMeanVarianceMinimumVarianceFrontierResponse200,
    },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Mean-Variance Minimum Variance Frontier',
      description:
        'Compute the discretized mean-variance minimum variance frontier associated to a list of assets, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraint\n\n> This endpoint is similar to the endpoint [`/portfolio/analysis/mean-variance/efficient-frontier`](#post-/portfolio/analysis/mean-variance/efficient-frontier), because the mean-variance efficient frontier is the "top" portion of the mean-variance minimum variance frontier.\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioAnalysisMeanVarianceMinimumVarianceFrontier',
    },
  })
  .post('/portfolio/analysis/return', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisReturnBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisReturnResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Arithmetic Return',
      description:
        'Compute the arithmetic return of one or several portfolio(s) from either:  \n* Portfolio assets arithmetic returns\n* Portfolio values\n\nReferences\n* [Wikipedia, Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Return)\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioAnalysisReturn',
    },
  })
  .post('/portfolio/analysis/returns/average', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisReturnsAverageBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisReturnsAverageResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Arithmetic Average Return',
      description:
        'Compute the arithmetic average of the arithmetic return(s) of one or several portfolio(s).\n\nReferences\n* [Wikipedia, Arithmetic Average Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Arithmetic_average_rate_of_return)\n',
      operationId: 'postPortfolioAnalysisReturnsAverage',
    },
  })
  .post('/portfolio/analysis/sharpe-ratio', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisSharpeRatioBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisSharpeRatioResponse200 },
    detail: {
      tags: ['Portfolio Analysis / Sharpe ratio'],
      summary: 'Sharpe Ratio',
      description:
        'Compute the Sharpe ratio of one or several portfolio(s) from either:\n* Portfolio assets arithmetic returns and assets covariance matrix\n* Portfolio values\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioAnalysisSharpeRatio',
    },
  })
  .post('/portfolio/analysis/sharpe-ratio/bias-adjusted', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisSharpeRatioBiasAdjustedBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisSharpeRatioBiasAdjustedResponse200 },
    detail: {
      tags: ['Portfolio Analysis / Sharpe ratio'],
      summary: 'Bias-Adjusted Sharpe Ratio',
      description:
        'Compute the Sharpe ratio of one or several portfolio(s), adjusted for small sample bias.\n\nReferences\n* [Opdyke, J., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n',
      operationId: 'postPortfolioAnalysisSharpeRatioBiasAdjusted',
    },
  })
  .post('/portfolio/analysis/sharpe-ratio/confidence-interval', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisSharpeRatioConfidenceIntervalBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisSharpeRatioConfidenceIntervalResponse200 },
    detail: {
      tags: ['Portfolio Analysis / Sharpe ratio'],
      summary: 'Sharpe Ratio Confidence Interval',
      description:
        'Build a confidence interval for the Sharpe ratio of one or several portfolio(s).\n\nReferences\n* [Opdyke, J.D., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n',
      operationId: 'postPortfolioAnalysisSharpeRatioConfidenceInterval',
    },
  })
  .post('/portfolio/analysis/sharpe-ratio/probabilistic', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisSharpeRatioProbabilisticBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisSharpeRatioProbabilisticResponse200 },
    detail: {
      tags: ['Portfolio Analysis / Sharpe ratio'],
      summary: 'Probabilistic Sharpe Ratio',
      description:
        'Compute the probabilistic Sharpe ratio of one or several portfolio(s).\n\nReferences\n* [Opdyke, J.D., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n* [Bailey, David H. and Lopez de Prado, Marcos, The Sharpe Ratio Efficient Frontier (April 1, 2012). Journal of Risk, Vol. 15, No. 2, Winter 2012/13](https://ssrn.com/abstract=1821643)\n',
      operationId: 'postPortfolioAnalysisSharpeRatioProbabilistic',
    },
  })
  .post(
    '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: PortfolioModel.postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthBody,
      response: {
        200: PortfolioModel.postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthResponse200,
      },
      detail: {
        tags: ['Portfolio Analysis / Sharpe ratio'],
        summary: 'Minimum Track Record Length',
        description:
          'Compute the minimum track record length of one or several portfolio(s).\n\nReferences\n* [Bailey, David H. and Lopez de Prado, Marcos, The Sharpe Ratio Efficient Frontier (April 1, 2012). Journal of Risk, Vol. 15, No. 2, Winter 2012/13](https://ssrn.com/abstract=1821643)\n',
        operationId: 'postPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength',
      },
    },
  )
  .post('/portfolio/analysis/tracking-error', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisTrackingErrorBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisTrackingErrorResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Tracking Error',
      description:
        'Compute the tracking error between a benchmark and one or several portfolio(s).\n\nReferences\n* [Wikipedia, Tracking error](https://en.wikipedia.org/wiki/Tracking_error) \n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution \n',
      operationId: 'postPortfolioAnalysisTrackingError',
    },
  })
  .post('/portfolio/analysis/ulcer-index', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisUlcerIndexBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisUlcerIndexResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Ulcer Index',
      description:
        'Compute the Ulcer Index of one or several portfolio(s).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n',
      operationId: 'postPortfolioAnalysisUlcerIndex',
    },
  })
  .post('/portfolio/analysis/ulcer-performance-index', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisUlcerPerformanceIndexBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisUlcerPerformanceIndexResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Ulcer Performance Index',
      description:
        'Compute the Ulcer Performance Index of one or several portfolio(s).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n',
      operationId: 'postPortfolioAnalysisUlcerPerformanceIndex',
    },
  })
  .post('/portfolio/analysis/value-at-risk', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisValueAtRiskBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisValueAtRiskResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Value At Risk',
      description:
        'Compute the value at risk of one or several portfolio(s) from portfolio values.\n\nReferences\n* [Wikipedia, Value at risk](https://en.wikipedia.org/wiki/Value_at_risk)\n* [Acerbi, C. and Tasche, D. (2002), Expected Shortfall: A Natural Coherent Alternative to Value at Risk. Economic Notes, 31: 379-388](https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0300.00091)\n',
      operationId: 'postPortfolioAnalysisValueAtRisk',
    },
  })
  .post('/portfolio/analysis/volatility', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioAnalysisVolatilityBody,
    response: { 200: PortfolioModel.postPortfolioAnalysisVolatilityResponse200 },
    detail: {
      tags: ['Portfolio Analysis'],
      summary: 'Volatility',
      description:
        'Compute the volatility (i.e., standard deviation) of one or several portfolio(s) from either:  \n* Portfolio assets covariance matrix\n* Portfolio values\n\nReferences\n* [Wikipedia, Standard Deviation](https://en.wikipedia.org/wiki/Standard_deviation#Finance)\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioAnalysisVolatility',
    },
  })
  .post('/portfolio/construction/investable', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioConstructionInvestableBody,
    response: { 200: PortfolioModel.postPortfolioConstructionInvestableResponse200 },
    detail: {
      tags: ['Portfolio Construction'],
      summary: 'Investable Portfolio',
      description:
        'Compute an investable portfolio as close as possible, in terms of assets weights, to a desired portfolio, taking into account:\n* The desired assets weights\n* The desired assets groups weights\n* The desired maximum assets groups weights\n* The prices of the assets\n* The portfolio value\n* The requirement to purchase some assets by round lots or by odd lots\n* The possibility to purchase some assets by a fractional quantity of shares\n* The requirement to purchase a minimum number of shares, or a minimum monetary value, for some assets\n\nReferences\n* [Steiner, Andreas, Accuracy and Rounding in Portfolio Construction](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2261131)\n',
      operationId: 'postPortfolioConstructionInvestable',
    },
  })
  .post('/portfolio/construction/mimicking', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioConstructionMimickingBody,
    response: { 200: PortfolioModel.postPortfolioConstructionMimickingResponse200 },
    detail: {
      tags: ['Portfolio Construction'],
      summary: 'Mimicking Portfolio',
      description:
        'Construct a portfolio as close as possible, in terms of returns, to a benchmark, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences \n* Konstantinos Benidis, Yiyong Feng, Daniel P. Palomar, Optimization Methods for Financial Index Tracking: From Theory to Practice, now publishers Inc (7 juin 2018)\n',
      operationId: 'postPortfolioConstructionMimicking',
    },
  })
  .post('/portfolio/construction/random', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioConstructionRandomBody,
    response: { 200: PortfolioModel.postPortfolioConstructionRandomResponse200 },
    detail: {
      tags: ['Portfolio Construction'],
      summary: 'Random Portfolio',
      description:
        'Construct one or several random portfolio(s), optionally subject to:       \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\n> Because of the nature of the endpoint, subsequent calls with the same input data will result in different output data.\n\nReferences\n* [William Thornton Shaw, Monte Carlo Portfolio Optimization for General Investor Risk-Return Objectives and Arbitrary Return Distributions: A Solution for Long-Only Portfolios](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1680224)\n',
      operationId: 'postPortfolioConstructionRandom',
    },
  })
  .post('/portfolio/optimization/equal-risk-contributions', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationEqualRiskContributionsBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationEqualRiskContributionsResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Equal Risk Contributions Portfolio',
      description:
        'Compute the asset weights of the equal risk contributions portfolio, optionally subject to:  \n* Minimum and maximum weights constraints  \n\nReferences\n * [Richard, Jean-Charles and Roncalli, Thierry, Constrained Risk Budgeting Portfolios: Theory, Algorithms, Applications & Puzzles](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3331184)\n',
      operationId: 'postPortfolioOptimizationEqualRiskContributions',
    },
  })
  .post('/portfolio/optimization/equal-sharpe-ratio-contributions', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationEqualSharpeRatioContributionsBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationEqualSharpeRatioContributionsResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Equal Sharpe Ratio Contributions Portfolio',
      description:
        'Compute the asset weights of the equal Sharpe Ratio contributions portfolio.\n\nReferences\n * [Andreas Steiner, Sharpe Ratio Contribution and Attribution Analysis](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1839166")\n',
      operationId: 'postPortfolioOptimizationEqualSharpeRatioContributions',
    },
  })
  .post('/portfolio/optimization/equal-volatility-weighted', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationEqualVolatilityWeightedBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationEqualVolatilityWeightedResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Equal Volatility Weighted Portfolio',
      description:
        'Compute the asset weights of the equal volatility-weighted portfolio.\n\nReferences\n * [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n',
      operationId: 'postPortfolioOptimizationEqualVolatilityWeighted',
    },
  })
  .post('/portfolio/optimization/equal-weighted', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationEqualWeightedBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationEqualWeightedResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Equal Weighted Portfolio',
      description:
        'Compute the asset weights of the equal-weighted portfolio.\n\nReferences\n * [Victor DeMiguel and al., Optimal Versus Naive Diversification: How Inefficient is the 1/N Portfolio Strategy?](https://academic.oup.com/rfs/article-abstract/22/5/1915/1592901?redirectedFrom=fulltext)\n',
      operationId: 'postPortfolioOptimizationEqualWeighted',
    },
  })
  .post('/portfolio/optimization/hierarchical-risk-parity', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationHierarchicalRiskParityBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationHierarchicalRiskParityResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Hierarchical Risk Parity Portfolio',
      description:
        'Compute the asset weights of the hierarchical risk parity portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Lopez de Prado, M. (2016). Building diversified portfolios that outperform out-of-sample. Journal of Portfolio Management, 42(4), 59–69](https://jpm.pm-research.com/content/42/4/59)\n * [Johann Pfitzinger & Nico Katzke, 2019. A constrained hierarchical risk parity algorithm with cluster-based capital allocation. Working Papers 14/2019, Stellenbosch University, Department of Economics](https://ideas.repec.org/p/sza/wpaper/wpapers328.html)\n',
      operationId: 'postPortfolioOptimizationHierarchicalRiskParity',
    },
  })
  .post('/portfolio/optimization/hierarchical-risk-parity/clustering-based', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationHierarchicalRiskParityClusteringBasedBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationHierarchicalRiskParityClusteringBasedResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Hierarchical Clustering-Based Risk Parity Portfolio',
      description:
        'Compute the asset weights of the hierarchical clustering-based risk parity portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Machine Learning for Asset Management: New Developments and Financial Applications, Emmanuel Jurczenko, Chapter 9, Harald Lohre,Carsten Rother,Kilian Axel Schäfer, Hierarchical Risk Parity: Accounting for Tail Dependencies in Multi-asset Multi-factor Allocations](https://onlinelibrary.wiley.com/doi/10.1002/9781119751182.ch9)\n * [Thomas Raffinot, Hierarchical Clustering-Based Asset Allocation, The Journal of Portfolio Management Multi-Asset Special Issue 2018, 44 (2) 89-99](https://jpm.pm-research.com/content/44/2/89.abstract)\n * [Raffinot, Thomas, The Hierarchical Equal Risk Contribution Portfolio](https://ssrn.com/abstract=3237540)\n * [Johann Pfitzinger & Nico Katzke, 2019. A constrained hierarchical risk parity algorithm with cluster-based capital allocation. Working Papers 14/2019, Stellenbosch University, Department of Economics](https://ideas.repec.org/p/sza/wpaper/wpapers328.html)\n',
      operationId: 'postPortfolioOptimizationHierarchicalRiskParityClusteringBased',
    },
  })
  .post('/portfolio/optimization/inverse-variance-weighted', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationInverseVarianceWeightedBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationInverseVarianceWeightedResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Inverse Variance Weighted Portfolio',
      description:
        'Compute the asset weights of the inverse variance-weighted portfolio.\n\nReferences\n * [Raul Leote de Carvalho and al., Demystifying Equity Risk-Based Strategies: A Simple Alpha Plus Beta Description](https://doi.org/10.3905/jpm.2012.38.3.056)\n',
      operationId: 'postPortfolioOptimizationInverseVarianceWeighted',
    },
  })
  .post('/portfolio/optimization/inverse-volatility-weighted', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationInverseVolatilityWeightedBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationInverseVolatilityWeightedResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Inverse Volatility Weighted Portfolio',
      description:
        'Compute the asset weights of the inverse volatility-weighted portfolio.\n\nReferences\n * [Raul Leote de Carvalho and al., Demystifying Equity Risk-Based Strategies: A Simple Alpha Plus Beta Description](https://doi.org/10.3905/jpm.2012.38.3.056)\n',
      operationId: 'postPortfolioOptimizationInverseVolatilityWeighted',
    },
  })
  .post('/portfolio/optimization/market-capitalization-weighted', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMarketCapitalizationWeightedBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationMarketCapitalizationWeightedResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Market Capitalization Weighted Portfolio',
      description:
        'Compute the asset weights of the market capitalization-weighted portfolio.\n\nReferences\n * [Wikipedia, Capitalization-weighted Index](https://en.wikipedia.org/wiki/Capitalization-weighted_index)\n',
      operationId: 'postPortfolioOptimizationMarketCapitalizationWeighted',
    },
  })
  .post('/portfolio/optimization/maximum-decorrelation', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMaximumDecorrelationBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMaximumDecorrelationResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Maximum Decorrelation Portfolio',
      description:
        'Compute the asset weights of the maximum decorrelation portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [F. Goltz, S. Sivasubramanian, Scientific Beta Maximum Decorrelation Indices](http://www.scientificbeta.com/download/file/scientific-beta-max-decorrelation-indices)\n',
      operationId: 'postPortfolioOptimizationMaximumDecorrelation',
    },
  })
  .post('/portfolio/optimization/maximum-return', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMaximumReturnBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMaximumReturnResponse200 },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Maximum Return Portfolio',
      description:
        'Compute the asset weights of the maximum return portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMaximumReturn',
    },
  })
  .post('/portfolio/optimization/maximum-return/diversified', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMaximumReturnDiversifiedBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMaximumReturnDiversifiedResponse200 },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Diversified Maximum Return Portfolio',
      description:
        'Compute the asset weights of the diversified maximum return portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMaximumReturnDiversified',
    },
  })
  .post('/portfolio/optimization/maximum-return/subset-resampling-based', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMaximumReturnSubsetResamplingBasedBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationMaximumReturnSubsetResamplingBasedResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Subset Resampling-Based Maximum Return Portfolio',
      description:
        'Compute the asset weights of the subset resampling-based maximum return portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMaximumReturnSubsetResamplingBased',
    },
  })
  .post('/portfolio/optimization/maximum-sharpe-ratio', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMaximumSharpeRatioBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMaximumSharpeRatioResponse200 },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Maximum Sharpe Ratio Portfolio',
      description:
        'Compute the asset weights of the maximum Sharpe ratio portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMaximumSharpeRatio',
    },
  })
  .post('/portfolio/optimization/maximum-sharpe-ratio/diversified', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMaximumSharpeRatioDiversifiedBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationMaximumSharpeRatioDiversifiedResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Diversified Maximum Sharpe Ratio Portfolio',
      description:
        'Compute the asset weights of the diversified maximum Sharpe ratio portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMaximumSharpeRatioDiversified',
    },
  })
  .post('/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Subset Resampling-Based Maximum Sharpe Ratio Portfolio',
      description:
        'Compute the asset weights of the susbet resampling-based maximum Sharpe ratio portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased',
    },
  })
  .post('/portfolio/optimization/maximum-ulcer-performance-index', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMaximumUlcerPerformanceIndexBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationMaximumUlcerPerformanceIndexResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Maximum Ulcer Performance Index Portfolio',
      description:
        'Compute the asset weights of the maximum Ulcer Performance Index portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nNotes:  \n* This endpoint will return an error if the maximum Ulcer Performance Index portfolio has a negative Ulcer Performance Index\n\nReferences\n * [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Portfolio Optimization with Drawdown Constraints, Supply Chain and Finance, p 209-228](https://doi.org/10.1142/9789812562586_0013)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Drawdown Measure in Portfolio Optimization, International Journal of Theoretical and Applied FinanceVol. 08, No. 01, pp. 13-58 (2005)](https://www.worldscientific.com/doi/10.1142/S0219024905002767)\n',
      operationId: 'postPortfolioOptimizationMaximumUlcerPerformanceIndex',
    },
  })
  .post('/portfolio/optimization/mean-variance-efficient', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMeanVarianceEfficientBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMeanVarianceEfficientResponse200 },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Mean-Variance Efficient Portfolio',
      description:
        'Compute the asset weights of a mean-variance efficient portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\n> A mean-variance efficient portfolio is a portfolio belonging to [the mean-variance efficient frontier](#post-/portfolio/analysis/mean-variance/efficient-frontier).\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMeanVarianceEfficient',
    },
  })
  .post('/portfolio/optimization/mean-variance-efficient/diversified', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMeanVarianceEfficientDiversifiedBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationMeanVarianceEfficientDiversifiedResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Diversified Mean-Variance Efficient Portfolio',
      description:
        'Compute the asset weights of a diversified mean-variance efficient portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\n> A diversified mean-variance efficient portfolio does NOT belong to [the mean-variance efficient frontier](#post-/portfolio/analysis/mean-variance/efficient-frontier), but is close to this frontier.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMeanVarianceEfficientDiversified',
    },
  })
  .post(
    '/portfolio/optimization/mean-variance-efficient/subset-resampling-based',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: PortfolioModel.postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedBody,
      response: {
        200: PortfolioModel.postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedResponse200,
      },
      detail: {
        tags: ['Portfolio Optimization / Mean-Variance'],
        summary: 'Subset Resampling-Based Mean-Variance Efficient Portfolio',
        description:
          'Compute the asset weights of a subset resampling-based  mean-variance efficient portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
        operationId: 'postPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased',
      },
    },
  )
  .post('/portfolio/optimization/minimum-correlation', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMinimumCorrelationBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMinimumCorrelationResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Minimum Correlation Portfolio',
      description:
        'Compute the asset weights of the (heuristic) minimum correlation portfolio, which is a portfolio built using the Minimum Correlation Algorithm discovered by [David Varadi](https://cssanalytics.wordpress.com/).\n\nReferences\n * [CSSA, Minimum Correlation Algorithm Paper Release](https://cssanalytics.wordpress.com/2012/09/21/minimum-correlation-algorithm-paper-release/)\n',
      operationId: 'postPortfolioOptimizationMinimumCorrelation',
    },
  })
  .post('/portfolio/optimization/minimum-ulcer-index', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMinimumUlcerIndexBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMinimumUlcerIndexResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Minimum Ulcer Index Portfolio',
      description:
        'Compute the asset weights of the minimum Ulcer Index portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Portfolio Optimization with Drawdown Constraints, Supply Chain and Finance, p 209-228](https://doi.org/10.1142/9789812562586_0013)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Drawdown Measure in Portfolio Optimization, International Journal of Theoretical and Applied FinanceVol. 08, No. 01, pp. 13-58 (2005)](https://www.worldscientific.com/doi/10.1142/S0219024905002767)\n',
      operationId: 'postPortfolioOptimizationMinimumUlcerIndex',
    },
  })
  .post('/portfolio/optimization/minimum-variance', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMinimumVarianceBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMinimumVarianceResponse200 },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Minimum Variance Portfolio',
      description:
        'Compute the asset weights of the minimum variance portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMinimumVariance',
    },
  })
  .post('/portfolio/optimization/minimum-variance/diversified', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMinimumVarianceDiversifiedBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationMinimumVarianceDiversifiedResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Diversified Minimum Variance Portfolio',
      description:
        'Compute the asset weights of the diversified minimum variance portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMinimumVarianceDiversified',
    },
  })
  .post('/portfolio/optimization/minimum-variance/subset-resampling-based', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedBody,
    response: {
      200: PortfolioModel.postPortfolioOptimizationMinimumVarianceSubsetResamplingBasedResponse200,
    },
    detail: {
      tags: ['Portfolio Optimization / Mean-Variance'],
      summary: 'Subset Resampling-Based Minimum Variance Portfolio',
      description:
        'Compute the asset weights of the subset resampling-based minimum variance portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n',
      operationId: 'postPortfolioOptimizationMinimumVarianceSubsetResamplingBased',
    },
  })
  .post('/portfolio/optimization/most-diversified', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioOptimizationMostDiversifiedBody,
    response: { 200: PortfolioModel.postPortfolioOptimizationMostDiversifiedResponse200 },
    detail: {
      tags: ['Portfolio Optimization'],
      summary: 'Most Diversified Portfolio',
      description:
        'Compute the asset weights of the most diversified portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Yves Choueifaty and Yves Coignard, Toward Maximum Diversification, The Journal of Portfolio Management Fall 2008, 35 (1) 40-51](https://doi.org/10.3905/JPM.2008.35.1.40)\n',
      operationId: 'postPortfolioOptimizationMostDiversified',
    },
  })
  .post('/portfolio/simulation/rebalancing/drift-weight', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioSimulationRebalancingDriftWeightBody,
    response: { 200: PortfolioModel.postPortfolioSimulationRebalancingDriftWeightResponse200 },
    detail: {
      tags: ['Portfolio Simulation'],
      summary: 'Drift-weight Portfolio Rebalancing',
      description:
        'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being never rebalanced (a.k.a. buy and hold).\n\nReferences\n* [Hillion, Pierre, The Ex-Ante Rebalancing Premium (March 11, 2016). INSEAD Working Paper No. 2016/15/FIN](https://ssrn.com/abstract=2746471)\n',
      operationId: 'postPortfolioSimulationRebalancingDriftWeight',
    },
  })
  .post('/portfolio/simulation/rebalancing/fixed-weight', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioSimulationRebalancingFixedWeightBody,
    response: { 200: PortfolioModel.postPortfolioSimulationRebalancingFixedWeightResponse200 },
    detail: {
      tags: ['Portfolio Simulation'],
      summary: 'Fixed-weight Portfolio Rebalancing',
      description:
        'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being rebalanced toward fixed weights at the beginning of each time period.\n\nReferences\n* [Hillion, Pierre, The Ex-Ante Rebalancing Premium (March 11, 2016). INSEAD Working Paper No. 2016/15/FIN](https://ssrn.com/abstract=2746471)        \n',
      operationId: 'postPortfolioSimulationRebalancingFixedWeight',
    },
  })
  .post('/portfolio/simulation/rebalancing/random-weight', ({ body }) => { throw new Error('Not implemented') }, {
    body: PortfolioModel.postPortfolioSimulationRebalancingRandomWeightBody,
    response: { 200: PortfolioModel.postPortfolioSimulationRebalancingRandomWeightResponse200 },
    detail: {
      tags: ['Portfolio Simulation'],
      summary: 'Random-weight Portfolio Rebalancing',
      description:
        'Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being rebalanced toward random weights at the beginning of each time period.\n\nReferences\n* [R Stein, Not fooled by randomness: Using random portfolios to analyse investment funds, Investment Analysts Journal, 43:79, 1-15, DOI: 10.1080/10293523.2014.11082564](https://www.tandfonline.com/doi/abs/10.1080/10293523.2014.11082564)\n',
      operationId: 'postPortfolioSimulationRebalancingRandomWeight',
    },
  })
