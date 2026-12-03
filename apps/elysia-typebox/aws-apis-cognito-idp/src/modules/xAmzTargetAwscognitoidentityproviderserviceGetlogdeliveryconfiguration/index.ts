import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CloudWatchLogsConfigurationTypeSchema,
  EventSourceNameSchema,
  GetLogDeliveryConfigurationRequestSchema,
  GetLogDeliveryConfigurationResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LogConfigurationListTypeSchema,
  LogConfigurationTypeSchema,
  LogDeliveryConfigurationTypeSchema,
  LogLevelSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceGetlogdeliveryconfigurationModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceGetlogdeliveryconfiguration = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CloudWatchLogsConfigurationType: CloudWatchLogsConfigurationTypeSchema,
    EventSourceName: EventSourceNameSchema,
    GetLogDeliveryConfigurationRequest: GetLogDeliveryConfigurationRequestSchema,
    GetLogDeliveryConfigurationResponse: GetLogDeliveryConfigurationResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogConfigurationListType: LogConfigurationListTypeSchema,
    LogConfigurationType: LogConfigurationTypeSchema,
    LogDeliveryConfigurationType: LogDeliveryConfigurationTypeSchema,
    LogLevel: LogLevelSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceGetlogdeliveryconfigurationModel.GetLogDeliveryConfigurationHeaders,
      body: 'GetLogDeliveryConfigurationRequest',
      response: {
        200: 'GetLogDeliveryConfigurationResponse',
        480: 'InvalidParameterException',
        481: 'InternalErrorException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Gets the detailed activity logging configuration for a user pool.',
        operationId: 'GetLogDeliveryConfiguration',
      },
    },
  )
