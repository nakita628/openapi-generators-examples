import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ConfigurationStatusSchema,
  DestinationUriSchema,
  InvalidArgumentExceptionSchema,
  NoDataRetentionExceptionSchema,
  NotificationDestinationConfigSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateNotificationConfigurationOutputSchema,
} from '../../components/schemas'
import { UpdatenotificationconfigurationModel } from './model'

export const updatenotificationconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    ConfigurationStatus: ConfigurationStatusSchema,
    DestinationUri: DestinationUriSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NoDataRetentionException: NoDataRetentionExceptionSchema,
    NotificationDestinationConfig: NotificationDestinationConfigSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateNotificationConfigurationOutput: UpdateNotificationConfigurationOutputSchema,
  })
  .post('/updateNotificationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatenotificationconfigurationModel.UpdateNotificationConfigurationHeaders,
    body: UpdatenotificationconfigurationModel.UpdateNotificationConfigurationBody,
    response: {
      200: 'UpdateNotificationConfigurationOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
      484: 'ResourceInUseException',
      485: 'NoDataRetentionException',
    },
    detail: {
      tags: [],
      description: 'Updates the notification information for a stream.',
      operationId: 'UpdateNotificationConfiguration',
    },
  })
