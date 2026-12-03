import { Elysia } from 'elysia'
import {
  EmptyRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetNotificationConfigurationListResponseSchema,
  NotificationConfigurationDetailsSchema,
  NotificationEventConfigurationSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { GetnotificationconfigurationlistModel } from './model'

export const getnotificationconfigurationlist = new Elysia()
  .model({
    EmptyRequest: EmptyRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetNotificationConfigurationListResponse: GetNotificationConfigurationListResponseSchema,
    NotificationConfigurationDetails: NotificationConfigurationDetailsSchema,
    NotificationEventConfiguration: NotificationEventConfigurationSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/getNotificationConfigurationList', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmptyRequest',
    response: {
      200: 'GetNotificationConfigurationListResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get a list of notification subscription configurations',
      description:
        'Returns the details of the configurations of all of the notification subscriptions in the platform of the executing user.',
      operationId: 'post-getNotificationConfigurationList',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
