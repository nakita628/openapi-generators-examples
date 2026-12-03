import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  GetTechnicalIndicators200ResponseSchema,
  GetTechnicalIndicators200ResponseDataValueSchema,
  TechnicalIndicatorsResponseMacdOutputValueSchema,
  TechnicalIndicatorsResponseMacdOutputValuesSchema,
  TechnicalIndicatorsResponseMacdParameterSchema,
  TechnicalIndicatorsResponseMacdParametersSchema,
  TechnicalIndicatorsResponseMacdTintingSchema,
} from '../../components/schemas'
import { TechnicalIndicatorsModel } from './model'

export const technicalIndicators = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    GetTechnicalIndicators200Response: GetTechnicalIndicators200ResponseSchema,
    GetTechnicalIndicators200ResponseDataValue: GetTechnicalIndicators200ResponseDataValueSchema,
    TechnicalIndicatorsResponseMacdOutputValue: TechnicalIndicatorsResponseMacdOutputValueSchema,
    TechnicalIndicatorsResponseMacdOutputValues: TechnicalIndicatorsResponseMacdOutputValuesSchema,
    TechnicalIndicatorsResponseMacdParameter: TechnicalIndicatorsResponseMacdParameterSchema,
    TechnicalIndicatorsResponseMacdParameters: TechnicalIndicatorsResponseMacdParametersSchema,
    TechnicalIndicatorsResponseMacdTinting: TechnicalIndicatorsResponseMacdTintingSchema,
  })
  .get('/technical_indicators', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GetTechnicalIndicators200Response',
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
      summary: 'Technical indicators',
      description:
        'The technical indicators endpoint provides a comprehensive list of available technical indicators, each represented as an object. This endpoint is useful for developers looking to integrate a variety of technical analysis tools into their applications, allowing for streamlined access to indicator data without needing to manually configure each one.',
      operationId: 'GetTechnicalIndicators',
    },
  })
