import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetNotificationConfigurationResponseSchema,
  NotificationConfigurationDetailsSchema,
  NotificationEventConfigurationSchema,
  ServiceErrorSchema,
  UpdateNotificationConfigurationRequestSchema,
} from '../../components/schemas'
import { UpdatenotificationconfigurationModel } from './model'

export const updatenotificationconfiguration = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetNotificationConfigurationResponse: GetNotificationConfigurationResponseSchema,
    NotificationConfigurationDetails: NotificationConfigurationDetailsSchema,
    NotificationEventConfiguration: NotificationEventConfigurationSchema,
    ServiceError: ServiceErrorSchema,
    UpdateNotificationConfigurationRequest: UpdateNotificationConfigurationRequestSchema,
  })
  .post('/updateNotificationConfiguration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateNotificationConfigurationRequest',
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
      summary: 'Update a notification subscription configuration',
      description:
        'Updates an existing notification subscription configuration. If you are updating the event types, you must provide all event types, otherwise the previous event type configuration will be overwritten.',
      operationId: 'post-updateNotificationConfiguration',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
