import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  CashFlowDataSchema,
  CashFlowDataCashFlowFromFinancingActivitiesSchema,
  CashFlowDataCashFlowFromInvestingActivitiesSchema,
  CashFlowDataCashFlowFromOperatingActivitiesSchema,
  CashFlowDataCashPositionSchema,
  CashFlowDataDirectMethodCashFlowSchema,
  CashFlowDataForeignAndDomesticSalesSchema,
  CashFlowDataSupplementalDataSchema,
  CashFlowStructSchema,
  CashFlowStructFinancingActivitiesSchema,
  CashFlowStructInvestingActivitiesSchema,
  CashFlowStructOperatingActivitiesSchema,
  GetCashFlowConsolidated200ResponseSchema,
  GetCashFlow200ResponseSchema,
  GetCashFlow200ResponseMetaSchema,
} from '../../components/schemas'
import { CashFlowModel } from './model'

export const cashFlow = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    CashFlowData: CashFlowDataSchema,
    CashFlowDataCashFlowFromFinancingActivities: CashFlowDataCashFlowFromFinancingActivitiesSchema,
    CashFlowDataCashFlowFromInvestingActivities: CashFlowDataCashFlowFromInvestingActivitiesSchema,
    CashFlowDataCashFlowFromOperatingActivities: CashFlowDataCashFlowFromOperatingActivitiesSchema,
    CashFlowDataCashPosition: CashFlowDataCashPositionSchema,
    CashFlowDataDirectMethodCashFlow: CashFlowDataDirectMethodCashFlowSchema,
    CashFlowDataForeignAndDomesticSales: CashFlowDataForeignAndDomesticSalesSchema,
    CashFlowDataSupplementalData: CashFlowDataSupplementalDataSchema,
    CashFlowStruct: CashFlowStructSchema,
    CashFlowStructFinancingActivities: CashFlowStructFinancingActivitiesSchema,
    CashFlowStructInvestingActivities: CashFlowStructInvestingActivitiesSchema,
    CashFlowStructOperatingActivities: CashFlowStructOperatingActivitiesSchema,
    GetCashFlowConsolidated200Response: GetCashFlowConsolidated200ResponseSchema,
    GetCashFlow200Response: GetCashFlow200ResponseSchema,
    GetCashFlow200ResponseMeta: GetCashFlow200ResponseMetaSchema,
  })
  .get('/cash_flow', ({ query }) => { throw new Error('Not implemented') }, {
    query: CashFlowModel.GetCashFlowQuery,
    response: {
      200: 'GetCashFlow200Response',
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
      summary: 'Cash flow',
      description:
        "The cash flow endpoint provides detailed information on a company's cash flow activities, including the net cash and cash equivalents moving in and out of the business. This data includes operating, investing, and financing cash flows, offering a comprehensive view of the company's liquidity and financial health.",
      operationId: 'GetCashFlow',
    },
  })
  .get('/cash_flow/consolidated', ({ query }) => { throw new Error('Not implemented') }, {
    query: CashFlowModel.GetCashFlowConsolidatedQuery,
    response: {
      200: 'GetCashFlowConsolidated200Response',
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
      summary: 'Cash flow consolidated',
      description:
        "The cash flow consolidated endpoint provides raw data on a company's consolidated cash flow, including the net cash and cash equivalents moving in and out of the business. It returns information on operating, investing, and financing activities, helping users track liquidity and financial health over a specified period.",
      operationId: 'GetCashFlowConsolidated',
    },
  })
