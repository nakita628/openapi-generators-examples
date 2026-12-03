import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetMutualFundsFamily200ResponseSchema,
  GetMutualFundsList200ResponseSchema,
  GetMutualFundsList200ResponseResultSchema,
  GetMutualFundsType200ResponseSchema,
  GetMutualFundsWorldComposition200ResponseSchema,
  GetMutualFundsWorldComposition200ResponseMutualFundSchema,
  GetMutualFundsWorldPerformance200ResponseSchema,
  GetMutualFundsWorldPerformance200ResponseMutualFundSchema,
  GetMutualFundsWorldPurchaseInfo200ResponseSchema,
  GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema,
  GetMutualFundsWorldRatings200ResponseSchema,
  GetMutualFundsWorldRatings200ResponseMutualFundSchema,
  GetMutualFundsWorldRisk200ResponseSchema,
  GetMutualFundsWorldRisk200ResponseMutualFundSchema,
  GetMutualFundsWorldSummary200ResponseSchema,
  GetMutualFundsWorldSummary200ResponseMutualFundSchema,
  GetMutualFundsWorldSustainability200ResponseSchema,
  GetMutualFundsWorldSustainability200ResponseMutualFundSchema,
  GetMutualFundsWorld200ResponseSchema,
  GetMutualFundsWorld200ResponseMutualFundSchema,
  GetMutualFundsWorld200ResponseMutualFundCompositionSchema,
  GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
  GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
  GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema,
  GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema,
  GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundPerformanceSchema,
  GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema,
  GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema,
  GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema,
  GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema,
  GetMutualFundsWorld200ResponseMutualFundRatingsSchema,
  GetMutualFundsWorld200ResponseMutualFundRiskSchema,
  GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
  GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundSummarySchema,
  GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema,
  GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema,
  GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
  MutualFundsListResponseListItemSchema,
  ResponseMutualFundWorldCompositionSchema,
  ResponseMutualFundWorldPerformanceSchema,
  ResponseMutualFundWorldPurchaseInfoSchema,
  ResponseMutualFundWorldRatingsSchema,
  ResponseMutualFundWorldRiskSchema,
  ResponseMutualFundWorldSummarySchema,
  ResponseMutualFundWorldSustainabilitySchema,
} from '../../components/schemas'
import { MutualFundsModel } from './model'

export const mutualFunds = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetMutualFundsFamily200Response: GetMutualFundsFamily200ResponseSchema,
    GetMutualFundsList200Response: GetMutualFundsList200ResponseSchema,
    GetMutualFundsList200ResponseResult: GetMutualFundsList200ResponseResultSchema,
    GetMutualFundsType200Response: GetMutualFundsType200ResponseSchema,
    GetMutualFundsWorldComposition200Response: GetMutualFundsWorldComposition200ResponseSchema,
    GetMutualFundsWorldComposition200ResponseMutualFund:
      GetMutualFundsWorldComposition200ResponseMutualFundSchema,
    GetMutualFundsWorldPerformance200Response: GetMutualFundsWorldPerformance200ResponseSchema,
    GetMutualFundsWorldPerformance200ResponseMutualFund:
      GetMutualFundsWorldPerformance200ResponseMutualFundSchema,
    GetMutualFundsWorldPurchaseInfo200Response: GetMutualFundsWorldPurchaseInfo200ResponseSchema,
    GetMutualFundsWorldPurchaseInfo200ResponseMutualFund:
      GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema,
    GetMutualFundsWorldRatings200Response: GetMutualFundsWorldRatings200ResponseSchema,
    GetMutualFundsWorldRatings200ResponseMutualFund:
      GetMutualFundsWorldRatings200ResponseMutualFundSchema,
    GetMutualFundsWorldRisk200Response: GetMutualFundsWorldRisk200ResponseSchema,
    GetMutualFundsWorldRisk200ResponseMutualFund:
      GetMutualFundsWorldRisk200ResponseMutualFundSchema,
    GetMutualFundsWorldSummary200Response: GetMutualFundsWorldSummary200ResponseSchema,
    GetMutualFundsWorldSummary200ResponseMutualFund:
      GetMutualFundsWorldSummary200ResponseMutualFundSchema,
    GetMutualFundsWorldSustainability200Response:
      GetMutualFundsWorldSustainability200ResponseSchema,
    GetMutualFundsWorldSustainability200ResponseMutualFund:
      GetMutualFundsWorldSustainability200ResponseMutualFundSchema,
    GetMutualFundsWorld200Response: GetMutualFundsWorld200ResponseSchema,
    GetMutualFundsWorld200ResponseMutualFund: GetMutualFundsWorld200ResponseMutualFundSchema,
    GetMutualFundsWorld200ResponseMutualFundComposition:
      GetMutualFundsWorld200ResponseMutualFundCompositionSchema,
    GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocation:
      GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdown:
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDuration:
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema,
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturity:
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema,
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInner:
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInner:
      GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInner:
      GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundPerformance:
      GetMutualFundsWorld200ResponseMutualFundPerformanceSchema,
    GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInner:
      GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInner:
      GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInner:
      GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInner:
      GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundPurchaseInfo:
      GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema,
    GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpenses:
      GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema,
    GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimums:
      GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema,
    GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricing:
      GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema,
    GetMutualFundsWorld200ResponseMutualFundRatings:
      GetMutualFundsWorld200ResponseMutualFundRatingsSchema,
    GetMutualFundsWorld200ResponseMutualFundRisk:
      GetMutualFundsWorld200ResponseMutualFundRiskSchema,
    GetMutualFundsWorld200ResponseMutualFundRiskValuationMetrics:
      GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
    GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInner:
      GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundSummary:
      GetMutualFundsWorld200ResponseMutualFundSummarySchema,
    GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInner:
      GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema,
    GetMutualFundsWorld200ResponseMutualFundSustainability:
      GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema,
    GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillars:
      GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
    MutualFundsListResponseListItem: MutualFundsListResponseListItemSchema,
    ResponseMutualFundWorldComposition: ResponseMutualFundWorldCompositionSchema,
    ResponseMutualFundWorldPerformance: ResponseMutualFundWorldPerformanceSchema,
    ResponseMutualFundWorldPurchaseInfo: ResponseMutualFundWorldPurchaseInfoSchema,
    ResponseMutualFundWorldRatings: ResponseMutualFundWorldRatingsSchema,
    ResponseMutualFundWorldRisk: ResponseMutualFundWorldRiskSchema,
    ResponseMutualFundWorldSummary: ResponseMutualFundWorldSummarySchema,
    ResponseMutualFundWorldSustainability: ResponseMutualFundWorldSustainabilitySchema,
  })
  .get('/mutual_funds/family', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsFamilyQuery,
    response: {
      200: 'GetMutualFundsFamily200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'MFs families',
      description:
        'The mutual funds family endpoint provides a comprehensive list of MF families, which are groups of mutual funds managed by the same investment company. This data is useful for users looking to explore or compare different fund families, understand the range of investment options offered by each, and identify potential investment opportunities within specific fund families.',
      operationId: 'GetMutualFundsFamily',
    },
  })
  .get('/mutual_funds/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsListQuery,
    response: {
      200: 'GetMutualFundsList200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'MFs directory',
      description:
        'The mutual funds directory endpoint provides a daily updated list of mutual funds, sorted in descending order by their total assets value. This endpoint is useful for retrieving an organized overview of available mutual funds.',
      operationId: 'GetMutualFundsList',
    },
  })
  .get('/mutual_funds/type', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsTypeQuery,
    response: {
      200: 'GetMutualFundsType200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'MFs types',
      description:
        'This endpoint provides detailed information on various types of mutual funds, such as equity, bond, and balanced funds, allowing users to understand the different investment options available.',
      operationId: 'GetMutualFundsType',
    },
  })
  .get('/mutual_funds/world', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsWorldQuery,
    response: {
      200: 'GetMutualFundsWorld200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'MF full data',
      description:
        'The mutual full data endpoint provides detailed information about global mutual funds. It returns a comprehensive dataset that includes a summary of the fund, its performance metrics, risk assessment, ratings, asset composition, purchase details, and sustainability factors. This endpoint is essential for users seeking in-depth insights into mutual funds on a global scale, allowing them to evaluate various aspects such as investment performance, risk levels, and environmental impact.',
      operationId: 'GetMutualFundsWorld',
    },
  })
  .get('/mutual_funds/world/composition', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsWorldCompositionQuery,
    response: {
      200: 'GetMutualFundsWorldComposition200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'Composition',
      description:
        'The mutual funds compositions endpoint provides detailed information about the portfolio composition of a specified mutual fund. It returns data on sector allocations, individual holdings, and their respective weighted exposures. This endpoint is useful for users seeking to understand the investment distribution and risk profile of a mutual fund.',
      operationId: 'GetMutualFundsWorldComposition',
    },
  })
  .get('/mutual_funds/world/performance', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsWorldPerformanceQuery,
    response: {
      200: 'GetMutualFundsWorldPerformance200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'Performance',
      description:
        'The mutual funds performances endpoint provides comprehensive performance data for mutual funds globally. It returns metrics such as trailing returns, annual returns, quarterly returns, and load-adjusted returns.',
      operationId: 'GetMutualFundsWorldPerformance',
    },
  })
  .get('/mutual_funds/world/purchase_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsWorldPurchaseInfoQuery,
    response: {
      200: 'GetMutualFundsWorldPurchaseInfo200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'Purchase info',
      description:
        'The mutual funds purchase information endpoint provides detailed purchasing details for global mutual funds. It returns data on minimum investment requirements, current pricing, and a list of brokerages where the mutual fund can be purchased. This endpoint is useful for users looking to understand the entry requirements and options available for investing in specific mutual funds.',
      operationId: 'GetMutualFundsWorldPurchaseInfo',
    },
  })
  .get('/mutual_funds/world/ratings', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsWorldRatingsQuery,
    response: {
      200: 'GetMutualFundsWorldRatings200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'Ratings',
      description:
        'The mutual funds ratings endpoint provides detailed ratings for mutual funds across global markets. It returns data on the performance and quality of mutual funds, including ratings calculated in-house by Twelve Data and from various financial institutions.',
      operationId: 'GetMutualFundsWorldRatings',
    },
  })
  .get('/mutual_funds/world/risk', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsWorldRiskQuery,
    response: {
      200: 'GetMutualFundsWorldRisk200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'Risk',
      description:
        'The mutual funds risk endpoint provides detailed risk metrics for global mutual funds. It returns data such as standard deviation, beta, and Sharpe ratio, which help assess the volatility and risk profile of mutual funds across different markets.',
      operationId: 'GetMutualFundsWorldRisk',
    },
  })
  .get('/mutual_funds/world/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsWorldSummaryQuery,
    response: {
      200: 'GetMutualFundsWorldSummary200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'Summary',
      description:
        'The mutual funds summary endpoint provides a concise overview of global mutual funds, including key details such as fund name, symbol, asset class, and region. This endpoint is useful for quickly obtaining essential information about various mutual funds worldwide, aiding in the comparison and selection of funds for investment portfolios.',
      operationId: 'GetMutualFundsWorldSummary',
    },
  })
  .get('/mutual_funds/world/sustainability', ({ query }) => { throw new Error('Not implemented') }, {
    query: MutualFundsModel.GetMutualFundsWorldSustainabilityQuery,
    response: {
      200: 'GetMutualFundsWorldSustainability200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['mutual_funds'],
      summary: 'Sustainability',
      description:
        'The mutual funds sustainability endpoint provides detailed information on the sustainability and Environmental, Social, and Governance (ESG) ratings of global mutual funds. It returns data such as ESG scores, sustainability metrics, and fund identifiers.',
      operationId: 'GetMutualFundsWorldSustainability',
    },
  })
