import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  CryptocurrencyExchangesResponseItemSchema,
  GetCryptocurrencyExchanges200ResponseSchema,
} from '../../components/schemas'
import { CryptocurrencyExchangesModel } from './model'

export const cryptocurrencyExchanges = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    CryptocurrencyExchangesResponseItem: CryptocurrencyExchangesResponseItemSchema,
    GetCryptocurrencyExchanges200Response: GetCryptocurrencyExchanges200ResponseSchema,
  })
  .get('/cryptocurrency_exchanges', ({ query }) => { throw new Error('Not implemented') }, {
    query: CryptocurrencyExchangesModel.GetCryptocurrencyExchangesQuery,
    response: {
      200: 'GetCryptocurrencyExchanges200Response',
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
      summary: 'Cryptocurrency exchanges',
      description:
        'The cryptocurrency exchanges endpoint provides a daily updated list of available cryptocurrency exchanges. It returns an array containing details about each exchange, such as exchange names and identifiers.',
      operationId: 'GetCryptocurrencyExchanges',
    },
  })
