import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ConfigurationStatusSchema,
  DescribeNotificationConfigurationOutputSchema,
  DestinationUriSchema,
  InvalidArgumentExceptionSchema,
  NotificationConfigurationSchema,
  NotificationDestinationConfigSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { DescribenotificationconfigurationModel } from './model'

export const describenotificationconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    ConfigurationStatus: ConfigurationStatusSchema,
    DescribeNotificationConfigurationOutput: DescribeNotificationConfigurationOutputSchema,
    DestinationUri: DestinationUriSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NotificationConfiguration: NotificationConfigurationSchema,
    NotificationDestinationConfig: NotificationDestinationConfigSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/describeNotificationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribenotificationconfigurationModel.DescribeNotificationConfigurationHeaders,
    body: DescribenotificationconfigurationModel.DescribeNotificationConfigurationBody,
    response: {
      200: 'DescribeNotificationConfigurationOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Gets the <code>NotificationConfiguration</code> for a given Kinesis video stream.',
      operationId: 'DescribeNotificationConfiguration',
    },
  })
