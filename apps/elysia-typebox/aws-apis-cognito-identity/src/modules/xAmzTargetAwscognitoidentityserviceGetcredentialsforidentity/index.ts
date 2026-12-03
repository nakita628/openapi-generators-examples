import { Elysia } from 'elysia'
import {
  ARNStringSchema,
  AccessKeyStringSchema,
  CredentialsSchema,
  DateTypeSchema,
  ExternalServiceExceptionSchema,
  GetCredentialsForIdentityInputSchema,
  GetCredentialsForIdentityResponseSchema,
  IdentityIdSchema,
  IdentityProviderTokenSchema,
  InternalErrorExceptionSchema,
  InvalidIdentityPoolConfigurationExceptionSchema,
  InvalidParameterExceptionSchema,
  LoginsMapSchema,
  NotAuthorizedExceptionSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecretKeyStringSchema,
  SessionTokenStringSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceGetcredentialsforidentityModel } from './model'

export const xAmzTargetAwscognitoidentityserviceGetcredentialsforidentity = new Elysia()
  .model({
    ARNString: ARNStringSchema,
    AccessKeyString: AccessKeyStringSchema,
    Credentials: CredentialsSchema,
    DateType: DateTypeSchema,
    ExternalServiceException: ExternalServiceExceptionSchema,
    GetCredentialsForIdentityInput: GetCredentialsForIdentityInputSchema,
    GetCredentialsForIdentityResponse: GetCredentialsForIdentityResponseSchema,
    IdentityId: IdentityIdSchema,
    IdentityProviderToken: IdentityProviderTokenSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidIdentityPoolConfigurationException: InvalidIdentityPoolConfigurationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LoginsMap: LoginsMapSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretKeyString: SecretKeyStringSchema,
    SessionTokenString: SessionTokenStringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceGetcredentialsforidentityModel.GetCredentialsForIdentityHeaders,
      body: 'GetCredentialsForIdentityInput',
      response: {
        200: 'GetCredentialsForIdentityResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'ResourceConflictException',
        484: 'TooManyRequestsException',
        485: 'InvalidIdentityPoolConfigurationException',
        486: 'InternalErrorException',
        487: 'ExternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns credentials for the provided identity ID. Any provided logins will be validated against supported login providers. If the token is for cognito-identity.amazonaws.com, it will be passed through to AWS Security Token Service with the appropriate role for the token.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
        operationId: 'GetCredentialsForIdentity',
      },
    },
  )
