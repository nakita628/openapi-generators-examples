import { Elysia } from 'elysia'
import {
  AdminUpdateDeviceStatusRequestSchema,
  AdminUpdateDeviceStatusResponseSchema,
  DeviceKeyTypeSchema,
  DeviceRememberedStatusTypeSchema,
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
import { XAmzTargetAwscognitoidentityproviderserviceAdminupdatedevicestatusModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminupdatedevicestatus = new Elysia()
  .model({
    AdminUpdateDeviceStatusRequest: AdminUpdateDeviceStatusRequestSchema,
    AdminUpdateDeviceStatusResponse: AdminUpdateDeviceStatusResponseSchema,
    DeviceKeyType: DeviceKeyTypeSchema,
    DeviceRememberedStatusType: DeviceRememberedStatusTypeSchema,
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
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminupdatedevicestatusModel.AdminUpdateDeviceStatusHeaders,
      body: 'AdminUpdateDeviceStatusRequest',
      response: {
        200: 'AdminUpdateDeviceStatusResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'InvalidUserPoolConfigurationException',
        483: 'TooManyRequestsException',
        484: 'NotAuthorizedException',
        485: 'UserNotFoundException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the device status as an administrator.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminUpdateDeviceStatus',
      },
    },
  )
