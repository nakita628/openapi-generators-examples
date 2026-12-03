import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  BooleanTypeSchema,
  GetUserPoolMfaConfigRequestSchema,
  GetUserPoolMfaConfigResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  RegionCodeTypeSchema,
  ResourceNotFoundExceptionSchema,
  SmsConfigurationTypeSchema,
  SmsMfaConfigTypeSchema,
  SmsVerificationMessageTypeSchema,
  SoftwareTokenMfaConfigTypeSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
  UserPoolMfaTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceGetuserpoolmfaconfigModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceGetuserpoolmfaconfig = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    BooleanType: BooleanTypeSchema,
    GetUserPoolMfaConfigRequest: GetUserPoolMfaConfigRequestSchema,
    GetUserPoolMfaConfigResponse: GetUserPoolMfaConfigResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    RegionCodeType: RegionCodeTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SmsConfigurationType: SmsConfigurationTypeSchema,
    SmsMfaConfigType: SmsMfaConfigTypeSchema,
    SmsVerificationMessageType: SmsVerificationMessageTypeSchema,
    SoftwareTokenMfaConfigType: SoftwareTokenMfaConfigTypeSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UserPoolMfaType: UserPoolMfaTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceGetuserpoolmfaconfigModel.GetUserPoolMfaConfigHeaders,
      body: 'GetUserPoolMfaConfigRequest',
      response: {
        200: 'GetUserPoolMfaConfigResponse',
        480: 'InvalidParameterException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'NotAuthorizedException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Gets the user pool multi-factor authentication (MFA) configuration.',
        operationId: 'GetUserPoolMfaConfig',
      },
    },
  )
