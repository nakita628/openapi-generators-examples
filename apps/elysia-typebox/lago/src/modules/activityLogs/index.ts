import { Elysia } from 'elysia'
import {
  ActivityLogSchema,
  ActivityLogObjectSchema,
  ActivityLogsPaginatedSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { ActivityLogsModel } from './model'

export const activityLogs = new Elysia()
  .model({
    ActivityLog: ActivityLogSchema,
    ActivityLogObject: ActivityLogObjectSchema,
    ActivityLogsPaginated: ActivityLogsPaginatedSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/activity_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActivityLogsModel.findAllActivityLogsQuery,
    response: {
      200: 'ActivityLogsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
    },
    detail: {
      tags: ['activity_logs'],
      summary: 'List all activity logs',
      description:
        'This endpoint retrieves all existing activity logs that represent actions performed on application resources. Logs are returned from the most recent to the oldest.',
      operationId: 'findAllActivityLogs',
    },
  })
  .get('/activity_logs/:activity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActivityLogsModel.findActivityLogParams,
    response: {
      200: 'ActivityLog',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['activity_logs'],
      summary: 'Retrieve an activity log',
      description:
        'This endpoint retrieves an existing activity log that represents an action performed on some resource. The activity log is identified by its unique activity_id.',
      operationId: 'findActivityLog',
    },
  })
