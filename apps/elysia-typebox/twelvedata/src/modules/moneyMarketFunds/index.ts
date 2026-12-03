import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetMoneyMarketFundsList200ResponseSchema,
  GetMoneyMarketFundsWorld200ResponseSchema,
  MoneyMarketFundsListResponseListItemSchema,
  MoneyMarketFundsWorldResponseItemSchema,
  MoneyMarketFundsWorldResponseItemSummarySchema,
} from '../../components/schemas'
import { MoneyMarketFundsModel } from './model'

export const moneyMarketFunds = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetMoneyMarketFundsList200Response: GetMoneyMarketFundsList200ResponseSchema,
    GetMoneyMarketFundsWorld200Response: GetMoneyMarketFundsWorld200ResponseSchema,
    MoneyMarketFundsListResponseListItem: MoneyMarketFundsListResponseListItemSchema,
    MoneyMarketFundsWorldResponseItem: MoneyMarketFundsWorldResponseItemSchema,
    MoneyMarketFundsWorldResponseItemSummary: MoneyMarketFundsWorldResponseItemSummarySchema,
  })
  .get('/money_market_funds/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: MoneyMarketFundsModel.GetMoneyMarketFundsListQuery,
    response: {
      200: 'GetMoneyMarketFundsList200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['money_market_funds'],
      summary: 'MMFs directory',
      description:
        'The money market funds directory endpoint provides a list of money market funds, sorted in descending order by their total fund size. This endpoint is useful for retrieving an organized overview of available money market funds.',
      operationId: 'GetMoneyMarketFundsList',
    },
  })
  .get('/money_market_funds/world', ({ query }) => { throw new Error('Not implemented') }, {
    query: MoneyMarketFundsModel.GetMoneyMarketFundsWorldQuery,
    response: {
      200: 'GetMoneyMarketFundsWorld200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['money_market_funds'],
      summary: 'MMF full data',
      description:
        'The money market fund full data endpoint provides detailed information about a global money market fund. It returns a comprehensive snapshot of the fund, including its identity, screener metrics (fund size, liquidity, weighted average maturity), yields, key facts, risk indicator, and key risks. This endpoint is essential for users seeking in-depth insights into a specific money market fund.',
      operationId: 'GetMoneyMarketFundsWorld',
    },
  })
