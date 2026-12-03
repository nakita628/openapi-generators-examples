import { Elysia, t } from 'elysia'
import {
  DeviceKeyTypeSchema,
  ForbiddenExceptionSchema,
  ForgetDeviceRequestSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidUserPoolConfigurationExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TokenModelTypeSchema,
  TooManyRequestsExceptionSchema,
  UserNotConfirmedExceptionSchema,
  UserNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceForgetdeviceModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceForgetdevice = new Elysia()
  .model({
    DeviceKeyType: DeviceKeyTypeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ForgetDeviceRequest: ForgetDeviceRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidUserPoolConfigurationException: InvalidUserPoolConfigurationExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TokenModelType: TokenModelTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscognitoidentityproviderserviceForgetdeviceModel.ForgetDeviceHeaders,
      body: 'ForgetDeviceRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InvalidUserPoolConfigurationException',
        485: 'PasswordResetRequiredException',
        486: 'UserNotFoundException',
        487: 'UserNotConfirmedException',
        488: 'InternalErrorException',
        489: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description:
          "<p>Forgets the specified device.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
        operationId: 'ForgetDevice',
      },
    },
  )
