import { Elysia } from 'elysia'
import {
  CreateLocateRequestSchema,
  ErrorResponseSchema,
  ListLocateQuotesResponseSchema,
  ListLocatesResponseSchema,
  LocateSchema,
  LocateErrorSchema,
  LocateQuoteSchema,
  LocateQuoteErrorSchema,
  LocateStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    CreateLocateRequest: CreateLocateRequestSchema,
    ErrorResponse: ErrorResponseSchema,
    ListLocateQuotesResponse: ListLocateQuotesResponseSchema,
    ListLocatesResponse: ListLocatesResponseSchema,
    Locate: LocateSchema,
    LocateError: LocateErrorSchema,
    LocateQuote: LocateQuoteSchema,
    LocateQuoteError: LocateQuoteErrorSchema,
    LocateStatus: LocateStatusSchema,
  })
  .get('/v1/locates', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listLocatesQuery,
    response: {
      200: 'ListLocatesResponse',
      400: 'LocateError',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Locates'],
      summary: 'List Locates',
      description:
        'Returns locates filtered by status, symbol, or date range. Results are sorted by `created_at` descending, with `id` descending as the tie-breaker. This endpoint is not available in paper trading.',
      operationId: 'listLocates',
    },
  })
  .post('/v1/locates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createLocatesHeaders,
    body: 'CreateLocateRequest',
    response: {
      201: 'Locate',
      400: 'LocateError',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      422: 'LocateError',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Locates'],
      summary: 'Create Locate',
      description:
        'Creates a locate request for a short sale. This endpoint is not available in paper trading.\n\n**Idempotency**: Reusing the same key with the same request returns the original\nlocate response. Reusing the same key with a different request returns HTTP 422.\n',
      operationId: 'createLocates',
    },
  })
  .get('/v1/locates/:locate_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getLocateParams,
    response: {
      200: 'Locate',
      400: 'LocateError',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Locates'],
      summary: 'Get Locate',
      description: 'Returns a locate by ID. This endpoint is not available in paper trading.',
      operationId: 'getLocate',
    },
  })
  .get('/v1/locates/quotes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listLocateQuotesQuery,
    response: {
      200: 'ListLocateQuotesResponse',
      400: 'LocateError',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Locates'],
      summary: 'Get Locate Quotes',
      description:
        'Returns locate availability and pricing for one or more symbols. This endpoint is not available in paper trading.',
      operationId: 'listLocateQuotes',
    },
  })
