import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CloudWatchLogsConfigurationTypeSchema,
  EventSourceNameSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LogConfigurationListTypeSchema,
  LogConfigurationTypeSchema,
  LogDeliveryConfigurationTypeSchema,
  LogLevelSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SetLogDeliveryConfigurationRequestSchema,
  SetLogDeliveryConfigurationResponseSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceSetlogdeliveryconfigurationModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceSetlogdeliveryconfiguration = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CloudWatchLogsConfigurationType: CloudWatchLogsConfigurationTypeSchema,
    EventSourceName: EventSourceNameSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogConfigurationListType: LogConfigurationListTypeSchema,
    LogConfigurationType: LogConfigurationTypeSchema,
    LogDeliveryConfigurationType: LogDeliveryConfigurationTypeSchema,
    LogLevel: LogLevelSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SetLogDeliveryConfigurationRequest: SetLogDeliveryConfigurationRequestSchema,
    SetLogDeliveryConfigurationResponse: SetLogDeliveryConfigurationResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceSetlogdeliveryconfigurationModel.SetLogDeliveryConfigurationHeaders,
      body: 'SetLogDeliveryConfigurationRequest',
      response: {
        200: 'SetLogDeliveryConfigurationResponse',
        480: 'InvalidParameterException',
        481: 'InternalErrorException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Sets up or modifies the detailed activity logging configuration of a user pool.',
        operationId: 'SetLogDeliveryConfiguration',
      },
    },
  )
