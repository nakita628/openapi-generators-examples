import { Elysia } from 'elysia'
import {
  ApiBadRequestErrorResponseBodySchema,
  ApiForbiddenErrorResponseBodySchema,
  ApiInternalServerErrorResponseBodySchema,
  ApiNotFoundErrorResponseBodySchema,
  ApiParameterTooLongErrorResponseBodySchema,
  ApiTooManyRequestsErrorResponseBodySchema,
  ApiUnauthorizedErrorResponseBodySchema,
  EdgarFilingFileSchema,
  EdgarFilingValueSchema,
  GetEdgarFilingsArchive200ResponseSchema,
  GetEdgarFilingsArchive200ResponseMetaSchema,
} from '../../components/schemas'
import { EdgarFilingsModel } from './model'

export const edgarFilings = new Elysia()
  .model({
    ApiBadRequestErrorResponseBody: ApiBadRequestErrorResponseBodySchema,
    ApiForbiddenErrorResponseBody: ApiForbiddenErrorResponseBodySchema,
    ApiInternalServerErrorResponseBody: ApiInternalServerErrorResponseBodySchema,
    ApiNotFoundErrorResponseBody: ApiNotFoundErrorResponseBodySchema,
    ApiParameterTooLongErrorResponseBody: ApiParameterTooLongErrorResponseBodySchema,
    ApiTooManyRequestsErrorResponseBody: ApiTooManyRequestsErrorResponseBodySchema,
    ApiUnauthorizedErrorResponseBody: ApiUnauthorizedErrorResponseBodySchema,
    EdgarFilingFile: EdgarFilingFileSchema,
    EdgarFilingValue: EdgarFilingValueSchema,
    GetEdgarFilingsArchive200Response: GetEdgarFilingsArchive200ResponseSchema,
    GetEdgarFilingsArchive200ResponseMeta: GetEdgarFilingsArchive200ResponseMetaSchema,
  })
  .get('/edgar_filings/archive', ({ query }) => { throw new Error('Not implemented') }, {
    query: EdgarFilingsModel.GetEdgarFilingsArchiveQuery,
    response: {
      200: 'GetEdgarFilingsArchive200Response',
      400: 'ApiBadRequestErrorResponseBody',
      401: 'ApiUnauthorizedErrorResponseBody',
      403: 'ApiForbiddenErrorResponseBody',
      404: 'ApiNotFoundErrorResponseBody',
      414: 'ApiParameterTooLongErrorResponseBody',
      429: 'ApiTooManyRequestsErrorResponseBody',
      500: 'ApiInternalServerErrorResponseBody',
    },
    detail: {
      tags: ['regulatory'],
      summary: 'EDGAR fillings',
      description:
        "The EDGAR fillings endpoint provides access to a comprehensive collection of financial documents submitted to the SEC, including real-time and historical forms, filings, and exhibits. Users can retrieve detailed information about company disclosures, financial statements, and regulatory submissions, enabling them to access essential compliance and financial data directly from the SEC's EDGAR system.",
      operationId: 'GetEdgarFilingsArchive',
    },
  })
