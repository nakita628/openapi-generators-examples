import { Elysia } from 'elysia'
import {
  AttributeMappingTypeSchema,
  CreateIdentityProviderRequestSchema,
  CreateIdentityProviderResponseSchema,
  DateTypeSchema,
  DuplicateProviderExceptionSchema,
  IdentityProviderTypeSchema,
  IdentityProviderTypeTypeSchema,
  IdpIdentifierTypeSchema,
  IdpIdentifiersListTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  ProviderDetailsTypeSchema,
  ProviderNameTypeSchema,
  ProviderNameTypeV1Schema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceCreateidentityproviderModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceCreateidentityprovider = new Elysia()
  .model({
    AttributeMappingType: AttributeMappingTypeSchema,
    CreateIdentityProviderRequest: CreateIdentityProviderRequestSchema,
    CreateIdentityProviderResponse: CreateIdentityProviderResponseSchema,
    DateType: DateTypeSchema,
    DuplicateProviderException: DuplicateProviderExceptionSchema,
    IdentityProviderType: IdentityProviderTypeSchema,
    IdentityProviderTypeType: IdentityProviderTypeTypeSchema,
    IdpIdentifierType: IdpIdentifierTypeSchema,
    IdpIdentifiersListType: IdpIdentifiersListTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ProviderDetailsType: ProviderDetailsTypeSchema,
    ProviderNameType: ProviderNameTypeSchema,
    ProviderNameTypeV1: ProviderNameTypeV1Schema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceCreateidentityproviderModel.CreateIdentityProviderHeaders,
      body: 'CreateIdentityProviderRequest',
      response: {
        200: 'CreateIdentityProviderResponse',
        480: 'InvalidParameterException',
        481: 'DuplicateProviderException',
        482: 'ResourceNotFoundException',
        483: 'NotAuthorizedException',
        484: 'TooManyRequestsException',
        485: 'LimitExceededException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates an IdP for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'CreateIdentityProvider',
      },
    },
  )
