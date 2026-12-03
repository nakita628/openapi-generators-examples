import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  LokiLabelsResponseSchema,
  LokiQuerySchema,
  LokiQueryResponseSchema,
  LokiValuesResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    LokiLabelsResponse: LokiLabelsResponseSchema,
    LokiQuery: LokiQuerySchema,
    LokiQueryResponse: LokiQueryResponseSchema,
    LokiValuesResponse: LokiValuesResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/logs/loki/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.lokiLabelsListQuery,
    response: {
      200: 'LokiLabelsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Logs'], summary: 'Loki labels', operationId: 'lokiLabelsList' },
  })
  .get('/logs/loki/values', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.lokiValuesListQuery,
    response: {
      200: 'LokiValuesResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Logs'], summary: 'Loki values', operationId: 'lokiValuesList' },
  })
  .post('/logs/loki/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LokiQuery',
    response: {
      200: 'LokiQueryResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Logs'], summary: 'Loki query', operationId: 'lokiQuery' },
  })
