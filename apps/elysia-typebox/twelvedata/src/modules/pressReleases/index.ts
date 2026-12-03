import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  PressReleaseSchema,
  PressReleasePaginationSchema,
  PressReleasesListParameters200ResponseSchema,
} from '../../components/schemas'
import { PressReleasesModel } from './model'

export const pressReleases = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    PressRelease: PressReleaseSchema,
    PressReleasePagination: PressReleasePaginationSchema,
    PressReleasesListParameters200Response: PressReleasesListParameters200ResponseSchema,
  })
  .get('/press_releases', ({ query }) => { throw new Error('Not implemented') }, {
    query: PressReleasesModel.PressReleasesListParametersQuery,
    response: {
      200: 'PressReleasesListParameters200Response',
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
      summary: 'Press releases',
      description:
        'The press releases endpoint offers structured, real-time access to official company press releases and corporate announcements from public entities across global markets.',
      operationId: 'PressReleasesListParameters',
    },
  })
