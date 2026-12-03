import { Elysia } from 'elysia'
import {
  AdminGetDeviceRequestSchema,
  AdminGetDeviceResponseSchema,
  AttributeListTypeSchema,
  AttributeNameTypeSchema,
  AttributeTypeSchema,
  AttributeValueTypeSchema,
  DateTypeSchema,
  DeviceKeyTypeSchema,
  DeviceTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidUserPoolConfigurationExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdmingetdeviceModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdmingetdevice = new Elysia()
  .model({
    AdminGetDeviceRequest: AdminGetDeviceRequestSchema,
    AdminGetDeviceResponse: AdminGetDeviceResponseSchema,
    AttributeListType: AttributeListTypeSchema,
    AttributeNameType: AttributeNameTypeSchema,
    AttributeType: AttributeTypeSchema,
    AttributeValueType: AttributeValueTypeSchema,
    DateType: DateTypeSchema,
    DeviceKeyType: DeviceKeyTypeSchema,
    DeviceType: DeviceTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidUserPoolConfigurationException: InvalidUserPoolConfigurationExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscognitoidentityproviderserviceAdmingetdeviceModel.AdminGetDeviceHeaders,
      body: 'AdminGetDeviceRequest',
      response: {
        200: 'AdminGetDeviceResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'InvalidUserPoolConfigurationException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
        485: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets the device, as an administrator.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminGetDevice',
      },
    },
  )
