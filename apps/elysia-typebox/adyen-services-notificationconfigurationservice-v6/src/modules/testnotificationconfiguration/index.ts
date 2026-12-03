import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  ExchangeMessageSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
  TestNotificationConfigurationRequestSchema,
  TestNotificationConfigurationResponseSchema,
} from '../../components/schemas'
import { TestnotificationconfigurationModel } from './model'

export const testnotificationconfiguration = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    ExchangeMessage: ExchangeMessageSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
    TestNotificationConfigurationRequest: TestNotificationConfigurationRequestSchema,
    TestNotificationConfigurationResponse: TestNotificationConfigurationResponseSchema,
  })
  .post('/testNotificationConfiguration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TestNotificationConfigurationRequest',
    response: {
      200: 'TestNotificationConfigurationResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Test a notification configuration',
      description:
        'Tests an existing notification subscription configuration. For each event type specified, a test notification will be generated and sent to the URL configured in the subscription specified.',
      operationId: 'post-testNotificationConfiguration',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
