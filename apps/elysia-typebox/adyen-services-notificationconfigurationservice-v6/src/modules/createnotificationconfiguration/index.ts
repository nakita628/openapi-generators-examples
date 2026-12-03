import { Elysia } from 'elysia'
import {
  CreateNotificationConfigurationRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetNotificationConfigurationResponseSchema,
  NotificationConfigurationDetailsSchema,
  NotificationEventConfigurationSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { CreatenotificationconfigurationModel } from './model'

export const createnotificationconfiguration = new Elysia()
  .model({
    CreateNotificationConfigurationRequest: CreateNotificationConfigurationRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetNotificationConfigurationResponse: GetNotificationConfigurationResponseSchema,
    NotificationConfigurationDetails: NotificationConfigurationDetailsSchema,
    NotificationEventConfiguration: NotificationEventConfigurationSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/createNotificationConfiguration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNotificationConfigurationRequest',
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
      summary: 'Subscribe to notifications',
      description:
        'Creates a subscription to notifications informing you of events on your platform. After the subscription is created, the events specified in the configuration will be sent to the URL specified in the configuration. Subscriptions must be configured on a per-event basis (as opposed to, for example, a per-account holder basis), so all event notifications of a marketplace and of a given type will be sent to the same endpoint(s). A marketplace may have multiple endpoints if desired; an event notification may be sent to as many or as few different endpoints as configured.',
      operationId: 'post-createNotificationConfiguration',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
