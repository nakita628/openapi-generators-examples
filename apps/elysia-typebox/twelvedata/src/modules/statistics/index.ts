import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetStatistics200ResponseSchema,
  GetStatistics200ResponseMetaSchema,
  GetStatistics200ResponseStatisticsSchema,
  GetStatistics200ResponseStatisticsDividendsAndSplitsSchema,
  GetStatistics200ResponseStatisticsFinancialsSchema,
  GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema,
  GetStatistics200ResponseStatisticsFinancialsCashFlowSchema,
  GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema,
  GetStatistics200ResponseStatisticsStockPriceSummarySchema,
  GetStatistics200ResponseStatisticsStockStatisticsSchema,
  GetStatistics200ResponseStatisticsValuationsMetricsSchema,
} from '../../components/schemas'
import { StatisticsModel } from './model'

export const statistics = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetStatistics200Response: GetStatistics200ResponseSchema,
    GetStatistics200ResponseMeta: GetStatistics200ResponseMetaSchema,
    GetStatistics200ResponseStatistics: GetStatistics200ResponseStatisticsSchema,
    GetStatistics200ResponseStatisticsDividendsAndSplits:
      GetStatistics200ResponseStatisticsDividendsAndSplitsSchema,
    GetStatistics200ResponseStatisticsFinancials:
      GetStatistics200ResponseStatisticsFinancialsSchema,
    GetStatistics200ResponseStatisticsFinancialsBalanceSheet:
      GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema,
    GetStatistics200ResponseStatisticsFinancialsCashFlow:
      GetStatistics200ResponseStatisticsFinancialsCashFlowSchema,
    GetStatistics200ResponseStatisticsFinancialsIncomeStatement:
      GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema,
    GetStatistics200ResponseStatisticsStockPriceSummary:
      GetStatistics200ResponseStatisticsStockPriceSummarySchema,
    GetStatistics200ResponseStatisticsStockStatistics:
      GetStatistics200ResponseStatisticsStockStatisticsSchema,
    GetStatistics200ResponseStatisticsValuationsMetrics:
      GetStatistics200ResponseStatisticsValuationsMetricsSchema,
  })
  .get('/statistics', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatisticsModel.GetStatisticsQuery,
    response: {
      200: 'GetStatistics200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['fundamentals'],
      summary: 'Statistics',
      description:
        "The statistics endpoint provides a comprehensive snapshot of a company's key financial statistics, including valuation metrics, revenue figures, profit margins, and other essential financial data. This endpoint is ideal for users seeking detailed insights into a company's financial health and performance metrics.",
      operationId: 'GetStatistics',
    },
  })
