import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  ExchangeScheduleResponseItemSchema,
  ExchangeScheduleSessionSchema,
  GetExchangeSchedule200ResponseSchema,
} from '../../components/schemas'
import { ExchangeScheduleModel } from './model'

export const exchangeSchedule = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    ExchangeScheduleResponseItem: ExchangeScheduleResponseItemSchema,
    ExchangeScheduleSession: ExchangeScheduleSessionSchema,
    GetExchangeSchedule200Response: GetExchangeSchedule200ResponseSchema,
  })
  .get('/exchange_schedule', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExchangeScheduleModel.GetExchangeScheduleQuery,
    response: {
      200: 'GetExchangeSchedule200Response',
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
      summary: 'Exchanges schedule',
      description:
        'The exchanges schedule endpoint provides detailed information about various stock exchanges, including their trading hours and operational days. This data is essential for users who need to know when specific exchanges are open for trading, allowing them to plan their activities around the availability of these markets.',
      operationId: 'GetExchangeSchedule',
    },
  })
