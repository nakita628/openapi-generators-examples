import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  AssetsInfoSchema,
  AssetsInfoCurrentAssetsSchema,
  AssetsInfoCurrentAssetsInventorySchema,
  AssetsInfoCurrentAssetsReceivablesSchema,
  AssetsInfoLiabilitiesSchema,
  AssetsInfoLiabilitiesCurrentLiabilitiesSchema,
  AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema,
  AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema,
  AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema,
  AssetsInfoNonCurrentAssetsSchema,
  AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema,
  BalanceSheetConsolidatedItemSchema,
  EquityInfoSchema,
  EquityInfoCapitalStockSchema,
  EquityInfoEquityAdjustmentsSchema,
  GetBalanceSheetConsolidated200ResponseSchema,
  GetBalanceSheet200ResponseSchema,
  GetBalanceSheet200ResponseBalanceSheetInnerSchema,
  GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema,
  GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema,
  GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema,
  GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema,
  GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema,
  GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema,
  GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema,
  GetBalanceSheet200ResponseMetaSchema,
} from '../../components/schemas'
import { BalanceSheetModel } from './model'

export const balanceSheet = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    AssetsInfo: AssetsInfoSchema,
    AssetsInfoCurrentAssets: AssetsInfoCurrentAssetsSchema,
    AssetsInfoCurrentAssetsInventory: AssetsInfoCurrentAssetsInventorySchema,
    AssetsInfoCurrentAssetsReceivables: AssetsInfoCurrentAssetsReceivablesSchema,
    AssetsInfoLiabilities: AssetsInfoLiabilitiesSchema,
    AssetsInfoLiabilitiesCurrentLiabilities: AssetsInfoLiabilitiesCurrentLiabilitiesSchema,
    AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpenses:
      AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema,
    AssetsInfoLiabilitiesNonCurrentLiabilities: AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema,
    AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligation:
      AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema,
    AssetsInfoNonCurrentAssets: AssetsInfoNonCurrentAssetsSchema,
    AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssets:
      AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema,
    BalanceSheetConsolidatedItem: BalanceSheetConsolidatedItemSchema,
    EquityInfo: EquityInfoSchema,
    EquityInfoCapitalStock: EquityInfoCapitalStockSchema,
    EquityInfoEquityAdjustments: EquityInfoEquityAdjustmentsSchema,
    GetBalanceSheetConsolidated200Response: GetBalanceSheetConsolidated200ResponseSchema,
    GetBalanceSheet200Response: GetBalanceSheet200ResponseSchema,
    GetBalanceSheet200ResponseBalanceSheetInner: GetBalanceSheet200ResponseBalanceSheetInnerSchema,
    GetBalanceSheet200ResponseBalanceSheetInnerAssets:
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema,
    GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssets:
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema,
    GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssets:
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema,
    GetBalanceSheet200ResponseBalanceSheetInnerLiabilities:
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema,
    GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilities:
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema,
    GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilities:
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema,
    GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquity:
      GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema,
    GetBalanceSheet200ResponseMeta: GetBalanceSheet200ResponseMetaSchema,
  })
  .get('/balance_sheet', ({ query }) => { throw new Error('Not implemented') }, {
    query: BalanceSheetModel.GetBalanceSheetQuery,
    response: {
      200: 'GetBalanceSheet200Response',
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
      summary: 'Balance sheet',
      description:
        "The balance sheet endpoint provides a detailed financial statement for a company, outlining its assets, liabilities, and shareholders' equity. This endpoint returns structured data that includes current and non-current assets, total liabilities, and equity figures, enabling users to assess a company's financial health and stability.",
      operationId: 'GetBalanceSheet',
    },
  })
  .get('/balance_sheet/consolidated', ({ query }) => { throw new Error('Not implemented') }, {
    query: BalanceSheetModel.GetBalanceSheetConsolidatedQuery,
    response: {
      200: 'GetBalanceSheetConsolidated200Response',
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
      summary: 'Balance sheet consolidated',
      description:
        "The balance sheet consolidated endpoint provides a detailed overview of a company's raw balance sheet, including a comprehensive summary of its assets, liabilities, and shareholders' equity. This endpoint is useful for retrieving financial data that reflects the overall financial position of a company, allowing users to access critical information about its financial health and structure.",
      operationId: 'GetBalanceSheetConsolidated',
    },
  })
