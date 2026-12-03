import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetNotificationConfigurationRequestSchema,
  GetNotificationConfigurationResponseSchema,
  NotificationConfigurationDetailsSchema,
  NotificationEventConfigurationSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { GetnotificationconfigurationModel } from './model'

export const getnotificationconfiguration = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetNotificationConfigurationRequest: GetNotificationConfigurationRequestSchema,
    GetNotificationConfigurationResponse: GetNotificationConfigurationResponseSchema,
    NotificationConfigurationDetails: NotificationConfigurationDetailsSchema,
    NotificationEventConfiguration: NotificationEventConfigurationSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/getNotificationConfiguration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetNotificationConfigurationRequest',
    response: {
      200: 'GetNotificationConfigurationResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get a notification subscription configuration',
      description: 'Returns the details of the configuration of a notification subscription.',
      operationId: 'post-getNotificationConfiguration',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
