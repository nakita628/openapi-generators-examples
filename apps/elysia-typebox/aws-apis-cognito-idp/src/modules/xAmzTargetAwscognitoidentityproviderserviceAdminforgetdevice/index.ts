import { Elysia, t } from 'elysia'
import {
  AdminForgetDeviceRequestSchema,
  DeviceKeyTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidUserPoolConfigurationExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminforgetdeviceModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminforgetdevice = new Elysia()
  .model({
    AdminForgetDeviceRequest: AdminForgetDeviceRequestSchema,
    DeviceKeyType: DeviceKeyTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidUserPoolConfigurationException: InvalidUserPoolConfigurationExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminforgetdeviceModel.AdminForgetDeviceHeaders,
      body: 'AdminForgetDeviceRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'InvalidUserPoolConfigurationException',
        483: 'TooManyRequestsException',
        484: 'NotAuthorizedException',
        485: 'UserNotFoundException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Forgets the device, as an administrator.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminForgetDevice',
      },
    },
  )
