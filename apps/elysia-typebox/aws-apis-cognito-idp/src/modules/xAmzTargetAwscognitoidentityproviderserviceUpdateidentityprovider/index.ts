import { Elysia } from 'elysia'
import {
  AttributeMappingTypeSchema,
  ConcurrentModificationExceptionSchema,
  DateTypeSchema,
  IdentityProviderTypeSchema,
  IdentityProviderTypeTypeSchema,
  IdpIdentifierTypeSchema,
  IdpIdentifiersListTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ProviderDetailsTypeSchema,
  ProviderNameTypeSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedIdentityProviderExceptionSchema,
  UpdateIdentityProviderRequestSchema,
  UpdateIdentityProviderResponseSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceUpdateidentityproviderModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceUpdateidentityprovider = new Elysia()
  .model({
    AttributeMappingType: AttributeMappingTypeSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DateType: DateTypeSchema,
    IdentityProviderType: IdentityProviderTypeSchema,
    IdentityProviderTypeType: IdentityProviderTypeTypeSchema,
    IdpIdentifierType: IdpIdentifierTypeSchema,
    IdpIdentifiersListType: IdpIdentifiersListTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ProviderDetailsType: ProviderDetailsTypeSchema,
    ProviderNameType: ProviderNameTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedIdentityProviderException: UnsupportedIdentityProviderExceptionSchema,
    UpdateIdentityProviderRequest: UpdateIdentityProviderRequestSchema,
    UpdateIdentityProviderResponse: UpdateIdentityProviderResponseSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceUpdateidentityproviderModel.UpdateIdentityProviderHeaders,
      body: 'UpdateIdentityProviderRequest',
      response: {
        200: 'UpdateIdentityProviderResponse',
        480: 'InvalidParameterException',
        481: 'UnsupportedIdentityProviderException',
        482: 'ResourceNotFoundException',
        483: 'ConcurrentModificationException',
        484: 'NotAuthorizedException',
        485: 'TooManyRequestsException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates IdP information for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'UpdateIdentityProvider',
      },
    },
  )
