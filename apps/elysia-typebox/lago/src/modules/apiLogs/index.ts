import { Elysia } from 'elysia'
import {
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiLogSchema,
  ApiLogObjectSchema,
  ApiLogsPaginatedSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { ApiLogsModel } from './model'

export const apiLogs = new Elysia()
  .model({
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiLog: ApiLogSchema,
    ApiLogObject: ApiLogObjectSchema,
    ApiLogsPaginated: ApiLogsPaginatedSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/api_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiLogsModel.findAllApiLogsQuery,
    response: { 200: 'ApiLogsPaginated', 401: 'ApiErrorUnauthorized', 403: 'ApiErrorForbidden' },
    detail: {
      tags: ['api_logs'],
      summary: 'List all API logs',
      description:
        "This endpoint retrieves all existing API logs, which represent the requests made to Lago's API. Logs are returned from the most recent to the oldest. Logs older than the retention period of your organization are left out. The retention period is 30 days unless another one was set for your organization.",
      operationId: 'findAllApiLogs',
    },
  })
  .get('/api_logs/:request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiLogsModel.findApiLogParams,
    response: {
      200: 'ApiLog',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['api_logs'],
      summary: 'Retrieve an API log',
      description:
        "This endpoint retrieves an existing API log, which represents a request made to Lago's API. The API log is identified by its request id.",
      operationId: 'findApiLog',
    },
  })
