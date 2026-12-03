import { Elysia, t } from 'elysia'
import {
  ExternalServiceExceptionSchema,
  IdentityIdSchema,
  IdentityProviderNameSchema,
  IdentityProviderTokenSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LoginsListSchema,
  LoginsMapSchema,
  NotAuthorizedExceptionSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnlinkIdentityInputSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceUnlinkidentityModel } from './model'

export const xAmzTargetAwscognitoidentityserviceUnlinkidentity = new Elysia()
  .model({
    ExternalServiceException: ExternalServiceExceptionSchema,
    IdentityId: IdentityIdSchema,
    IdentityProviderName: IdentityProviderNameSchema,
    IdentityProviderToken: IdentityProviderTokenSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LoginsList: LoginsListSchema,
    LoginsMap: LoginsMapSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnlinkIdentityInput: UnlinkIdentityInputSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceUnlinkidentityModel.UnlinkIdentityHeaders,
    body: 'UnlinkIdentityInput',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'ResourceConflictException',
      484: 'TooManyRequestsException',
      485: 'InternalErrorException',
      486: 'ExternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Unlinks a federated identity from an existing account. Unlinked logins will be considered new identities next time they are seen. Removing the last linked login will make this identity inaccessible.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
      operationId: 'UnlinkIdentity',
    },
  })
