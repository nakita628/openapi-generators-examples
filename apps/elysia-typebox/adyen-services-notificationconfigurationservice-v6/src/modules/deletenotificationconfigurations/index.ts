import { Elysia } from 'elysia'
import {
  DeleteNotificationConfigurationRequestSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GenericResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DeletenotificationconfigurationsModel } from './model'

export const deletenotificationconfigurations = new Elysia()
  .model({
    DeleteNotificationConfigurationRequest: DeleteNotificationConfigurationRequestSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GenericResponse: GenericResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/deleteNotificationConfigurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteNotificationConfigurationRequest',
    response: {
      200: 'GenericResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Delete a notification subscription configuration',
      description:
        'Deletes an existing notification subscription configuration. After the subscription is deleted, no further event notifications will be sent to the URL defined in the subscription.',
      operationId: 'post-deleteNotificationConfigurations',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
