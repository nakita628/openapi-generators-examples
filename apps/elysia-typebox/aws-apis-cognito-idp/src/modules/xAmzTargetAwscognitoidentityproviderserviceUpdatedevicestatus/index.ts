import { Elysia } from 'elysia'
import {
  DeviceKeyTypeSchema,
  DeviceRememberedStatusTypeSchema,
  ForbiddenExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidUserPoolConfigurationExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TokenModelTypeSchema,
  TooManyRequestsExceptionSchema,
  UpdateDeviceStatusRequestSchema,
  UpdateDeviceStatusResponseSchema,
  UserNotConfirmedExceptionSchema,
  UserNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceUpdatedevicestatusModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceUpdatedevicestatus = new Elysia()
  .model({
    DeviceKeyType: DeviceKeyTypeSchema,
    DeviceRememberedStatusType: DeviceRememberedStatusTypeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidUserPoolConfigurationException: InvalidUserPoolConfigurationExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TokenModelType: TokenModelTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateDeviceStatusRequest: UpdateDeviceStatusRequestSchema,
    UpdateDeviceStatusResponse: UpdateDeviceStatusResponseSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceUpdatedevicestatusModel.UpdateDeviceStatusHeaders,
      body: 'UpdateDeviceStatusRequest',
      response: {
        200: 'UpdateDeviceStatusResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'InvalidUserPoolConfigurationException',
        484: 'TooManyRequestsException',
        485: 'PasswordResetRequiredException',
        486: 'UserNotFoundException',
        487: 'UserNotConfirmedException',
        488: 'InternalErrorException',
        489: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description:
          "<p>Updates the device status.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
        operationId: 'UpdateDeviceStatus',
      },
    },
  )
