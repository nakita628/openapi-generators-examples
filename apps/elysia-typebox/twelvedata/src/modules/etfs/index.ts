import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  ETFsListResponseItemSchema,
  EtfResponseItemSchema,
  EtfResponseItemAccessSchema,
  GetETFsFamily200ResponseSchema,
  GetETFsList200ResponseSchema,
  GetETFsList200ResponseResultSchema,
  GetETFsType200ResponseSchema,
  GetETFsWorldComposition200ResponseSchema,
  GetETFsWorldComposition200ResponseEtfSchema,
  GetETFsWorldComposition200ResponseEtfCompositionSchema,
  GetETFsWorldPerformance200ResponseSchema,
  GetETFsWorldPerformance200ResponseEtfSchema,
  GetETFsWorldPerformance200ResponseEtfPerformanceSchema,
  GetETFsWorldRisk200ResponseSchema,
  GetETFsWorldRisk200ResponseEtfSchema,
  GetETFsWorldRisk200ResponseEtfRiskSchema,
  GetETFsWorldSummary200ResponseSchema,
  GetETFsWorldSummary200ResponseEtfSchema,
  GetETFsWorldSummary200ResponseEtfSummarySchema,
  GetETFsWorld200ResponseSchema,
  GetETFsWorld200ResponseEtfSchema,
  GetETFsWorld200ResponseEtfCompositionSchema,
  GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema,
  GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema,
  GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema,
  GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema,
  GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema,
  GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema,
  GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema,
  GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema,
  GetETFsWorld200ResponseEtfPerformanceSchema,
  GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema,
  GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema,
  GetETFsWorld200ResponseEtfRiskSchema,
  GetETFsWorld200ResponseEtfRiskValuationMetricsSchema,
  GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema,
  GetETFsWorld200ResponseEtfSummarySchema,
  GetEtf200ResponseSchema,
} from '../../components/schemas'
import { EtfsModel } from './model'

export const etfs = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    ETFsListResponseItem: ETFsListResponseItemSchema,
    EtfResponseItem: EtfResponseItemSchema,
    EtfResponseItemAccess: EtfResponseItemAccessSchema,
    GetETFsFamily200Response: GetETFsFamily200ResponseSchema,
    GetETFsList200Response: GetETFsList200ResponseSchema,
    GetETFsList200ResponseResult: GetETFsList200ResponseResultSchema,
    GetETFsType200Response: GetETFsType200ResponseSchema,
    GetETFsWorldComposition200Response: GetETFsWorldComposition200ResponseSchema,
    GetETFsWorldComposition200ResponseEtf: GetETFsWorldComposition200ResponseEtfSchema,
    GetETFsWorldComposition200ResponseEtfComposition:
      GetETFsWorldComposition200ResponseEtfCompositionSchema,
    GetETFsWorldPerformance200Response: GetETFsWorldPerformance200ResponseSchema,
    GetETFsWorldPerformance200ResponseEtf: GetETFsWorldPerformance200ResponseEtfSchema,
    GetETFsWorldPerformance200ResponseEtfPerformance:
      GetETFsWorldPerformance200ResponseEtfPerformanceSchema,
    GetETFsWorldRisk200Response: GetETFsWorldRisk200ResponseSchema,
    GetETFsWorldRisk200ResponseEtf: GetETFsWorldRisk200ResponseEtfSchema,
    GetETFsWorldRisk200ResponseEtfRisk: GetETFsWorldRisk200ResponseEtfRiskSchema,
    GetETFsWorldSummary200Response: GetETFsWorldSummary200ResponseSchema,
    GetETFsWorldSummary200ResponseEtf: GetETFsWorldSummary200ResponseEtfSchema,
    GetETFsWorldSummary200ResponseEtfSummary: GetETFsWorldSummary200ResponseEtfSummarySchema,
    GetETFsWorld200Response: GetETFsWorld200ResponseSchema,
    GetETFsWorld200ResponseEtf: GetETFsWorld200ResponseEtfSchema,
    GetETFsWorld200ResponseEtfComposition: GetETFsWorld200ResponseEtfCompositionSchema,
    GetETFsWorld200ResponseEtfCompositionAssetAllocation:
      GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema,
    GetETFsWorld200ResponseEtfCompositionBondBreakdown:
      GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema,
    GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDuration:
      GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema,
    GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturity:
      GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema,
    GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInner:
      GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema,
    GetETFsWorld200ResponseEtfCompositionCountryAllocationInner:
      GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema,
    GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInner:
      GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema,
    GetETFsWorld200ResponseEtfCompositionTopHoldingsInner:
      GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema,
    GetETFsWorld200ResponseEtfPerformance: GetETFsWorld200ResponseEtfPerformanceSchema,
    GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInner:
      GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema,
    GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInner:
      GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema,
    GetETFsWorld200ResponseEtfRisk: GetETFsWorld200ResponseEtfRiskSchema,
    GetETFsWorld200ResponseEtfRiskValuationMetrics:
      GetETFsWorld200ResponseEtfRiskValuationMetricsSchema,
    GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInner:
      GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema,
    GetETFsWorld200ResponseEtfSummary: GetETFsWorld200ResponseEtfSummarySchema,
    GetEtf200Response: GetEtf200ResponseSchema,
  })
  .get('/etfs', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetEtfQuery,
    response: {
      200: 'GetEtf200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['reference_data'],
      summary: 'ETFs',
      description:
        'The ETFs endpoint provides a daily updated list of all available Exchange-Traded Funds. It returns an array containing detailed information about each ETF, including its symbol, name, and other relevant identifiers. This endpoint is useful for retrieving a comprehensive catalog of ETFs for portfolio management, investment tracking, or financial analysis.',
      operationId: 'GetEtf',
    },
  })
  .get('/etfs/family', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetETFsFamilyQuery,
    response: {
      200: 'GetETFsFamily200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['etfs'],
      summary: 'ETFs families',
      description:
        'Retrieve a comprehensive list of exchange-traded fund (ETF) families, providing users with detailed information on various ETF groups available in the market. This endpoint is ideal for users looking to explore different ETF categories, compare offerings, or integrate ETF family data into their financial applications.',
      operationId: 'GetETFsFamily',
    },
  })
  .get('/etfs/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetETFsListQuery,
    response: {
      200: 'GetETFsList200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['etfs'],
      summary: 'ETFs directory',
      description:
        'The ETFs directory endpoint provides a daily updated list of exchange-traded funds, sorted by total assets in descending order. This endpoint is useful for retrieving comprehensive ETF data, including fund names and asset values, to assist users in quickly identifying the ETFs available.',
      operationId: 'GetETFsList',
    },
  })
  .get('/etfs/type', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetETFsTypeQuery,
    response: {
      200: 'GetETFsType200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['etfs'],
      summary: 'ETFs types',
      description:
        'The ETFs Types endpoint provides a concise list of ETF categories by market (e.g., Singapore, United States), including types like "Equity Precious Metals" and "Large Blend." It supports targeted investment research and portfolio diversification.',
      operationId: 'GetETFsType',
    },
  })
  .get('/etfs/world', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetETFsWorldQuery,
    response: {
      200: 'GetETFsWorld200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['etfs'],
      summary: 'ETF full data',
      description:
        'The ETF full data endpoint provides detailed information about global Exchange-Traded Funds. It returns comprehensive data, including a summary, performance metrics, risk assessment, and composition details. This endpoint is ideal for users seeking an in-depth analysis of worldwide ETFs, enabling them to access key financial metrics and portfolio breakdowns.',
      operationId: 'GetETFsWorld',
    },
  })
  .get('/etfs/world/composition', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetETFsWorldCompositionQuery,
    response: {
      200: 'GetETFsWorldComposition200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['etfs'],
      summary: 'Composition',
      description:
        'The ETFs composition endpoint provides detailed information about the composition of global Exchange-Traded Funds. It returns data on the sectors included in the ETF, specific holding details, and the weighted exposure of each component. This endpoint is useful for users who need to understand the specific makeup and sector distribution of an ETF portfolio.',
      operationId: 'GetETFsWorldComposition',
    },
  })
  .get('/etfs/world/performance', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetETFsWorldPerformanceQuery,
    response: {
      200: 'GetETFsWorldPerformance200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['etfs'],
      summary: 'Performance',
      description:
        'The ETFs performance endpoint provides comprehensive performance data for exchange-traded funds globally. It returns detailed metrics such as trailing returns and annual returns, enabling users to evaluate the historical performance of various ETFs. This endpoint is ideal for users looking to compare ETF performance over different time periods and assess their investment potential.',
      operationId: 'GetETFsWorldPerformance',
    },
  })
  .get('/etfs/world/risk', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetETFsWorldRiskQuery,
    response: {
      200: 'GetETFsWorldRisk200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['etfs'],
      summary: 'Risk',
      description:
        'The ETFs risk endpoint provides essential risk metrics for global Exchange Traded Funds. It returns data such as volatility, beta, and other risk-related indicators, enabling users to assess the potential risk associated with investing in various ETFs worldwide.',
      operationId: 'GetETFsWorldRisk',
    },
  })
  .get('/etfs/world/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfsModel.GetETFsWorldSummaryQuery,
    response: {
      200: 'GetETFsWorldSummary200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['etfs'],
      summary: 'Summary',
      description:
        'The ETFs summary endpoint provides a concise overview of global Exchange-Traded Funds. It returns key data points such as ETF names, symbols, and current market values, enabling users to quickly assess the performance and status of various international ETFs. This summary is ideal for users who need a snapshot of the global ETF landscape without delving into detailed analysis.',
      operationId: 'GetETFsWorldSummary',
    },
  })
