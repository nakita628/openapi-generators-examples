import { Elysia } from 'elysia'
import {
  AdminListDevicesRequestSchema,
  AdminListDevicesResponseSchema,
  AttributeListTypeSchema,
  AttributeNameTypeSchema,
  AttributeTypeSchema,
  AttributeValueTypeSchema,
  DateTypeSchema,
  DeviceKeyTypeSchema,
  DeviceListTypeSchema,
  DeviceTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidUserPoolConfigurationExceptionSchema,
  NotAuthorizedExceptionSchema,
  QueryLimitTypeSchema,
  ResourceNotFoundExceptionSchema,
  SearchPaginationTokenTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminlistdevicesModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminlistdevices = new Elysia()
  .model({
    AdminListDevicesRequest: AdminListDevicesRequestSchema,
    AdminListDevicesResponse: AdminListDevicesResponseSchema,
    AttributeListType: AttributeListTypeSchema,
    AttributeNameType: AttributeNameTypeSchema,
    AttributeType: AttributeTypeSchema,
    AttributeValueType: AttributeValueTypeSchema,
    DateType: DateTypeSchema,
    DeviceKeyType: DeviceKeyTypeSchema,
    DeviceListType: DeviceListTypeSchema,
    DeviceType: DeviceTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidUserPoolConfigurationException: InvalidUserPoolConfigurationExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    QueryLimitType: QueryLimitTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SearchPaginationTokenType: SearchPaginationTokenTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminlistdevicesModel.AdminListDevicesHeaders,
      body: 'AdminListDevicesRequest',
      response: {
        200: 'AdminListDevicesResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'InvalidUserPoolConfigurationException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
        485: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists devices, as an administrator.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminListDevices',
      },
    },
  )
