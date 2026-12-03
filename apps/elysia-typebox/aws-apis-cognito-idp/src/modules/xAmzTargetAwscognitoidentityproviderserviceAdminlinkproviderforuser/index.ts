import { Elysia } from 'elysia'
import {
  AdminLinkProviderForUserRequestSchema,
  AdminLinkProviderForUserResponseSchema,
  AliasExistsExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  ProviderNameTypeSchema,
  ProviderUserIdentifierTypeSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UserNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminlinkproviderforuserModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminlinkproviderforuser = new Elysia()
  .model({
    AdminLinkProviderForUserRequest: AdminLinkProviderForUserRequestSchema,
    AdminLinkProviderForUserResponse: AdminLinkProviderForUserResponseSchema,
    AliasExistsException: AliasExistsExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ProviderNameType: ProviderNameTypeSchema,
    ProviderUserIdentifierType: ProviderUserIdentifierTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminlinkproviderforuserModel.AdminLinkProviderForUserHeaders,
      body: 'AdminLinkProviderForUserRequest',
      response: {
        200: 'AdminLinkProviderForUserResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'UserNotFoundException',
        485: 'AliasExistsException',
        486: 'LimitExceededException',
        487: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Links an existing user account in a user pool (<code>DestinationUser</code>) to an identity from an external IdP (<code>SourceUser</code>) based on a specified attribute name and value from the external IdP. This allows you to create a link from the existing user account to an external federated user identity that has not yet been used to sign in. You can then use the federated user identity to sign in as the existing user account. </p> <p> For example, if there is an existing user with a username and password, this API links that user to a federated user identity. When the user signs in with a federated user identity, they sign in as the existing user account.</p> <note> <p>The maximum number of federated identities linked to a user is five.</p> </note> <important> <p>Because this API allows a user with an external federated identity to sign in as an existing user in the user pool, it is critical that it only be used with external IdPs and provider attributes that have been trusted by the application owner.</p> </important> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminLinkProviderForUser',
      },
    },
  )
