import { Elysia, t } from 'elysia'
import {
  DeveloperProviderNameSchema,
  DeveloperUserIdentifierSchema,
  IdentityIdSchema,
  IdentityPoolIdSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnlinkDeveloperIdentityInputSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceUnlinkdeveloperidentityModel } from './model'

export const xAmzTargetAwscognitoidentityserviceUnlinkdeveloperidentity = new Elysia()
  .model({
    DeveloperProviderName: DeveloperProviderNameSchema,
    DeveloperUserIdentifier: DeveloperUserIdentifierSchema,
    IdentityId: IdentityIdSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnlinkDeveloperIdentityInput: UnlinkDeveloperIdentityInputSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceUnlinkdeveloperidentityModel.UnlinkDeveloperIdentityHeaders,
      body: 'UnlinkDeveloperIdentityInput',
      response: {
        200: t.Void(),
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'ResourceConflictException',
        484: 'TooManyRequestsException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Unlinks a <code>DeveloperUserIdentifier</code> from an existing identity. Unlinked developer users will be considered new identities next time they are seen. If, for a given Cognito identity, you remove all federated identities as well as the developer user identifier, the Cognito identity becomes inaccessible.</p> <p>You must use AWS Developer credentials to call this API.</p>',
        operationId: 'UnlinkDeveloperIdentity',
      },
    },
  )
