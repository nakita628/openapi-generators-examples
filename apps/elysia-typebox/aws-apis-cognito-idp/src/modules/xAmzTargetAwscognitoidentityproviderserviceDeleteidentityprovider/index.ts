import { Elysia, t } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteIdentityProviderRequestSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ProviderNameTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedIdentityProviderExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDeleteidentityproviderModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDeleteidentityprovider = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteIdentityProviderRequest: DeleteIdentityProviderRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ProviderNameType: ProviderNameTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedIdentityProviderException: UnsupportedIdentityProviderExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDeleteidentityproviderModel.DeleteIdentityProviderHeaders,
      body: 'DeleteIdentityProviderRequest',
      response: {
        200: t.Void(),
        480: 'InvalidParameterException',
        481: 'UnsupportedIdentityProviderException',
        482: 'ConcurrentModificationException',
        483: 'ResourceNotFoundException',
        484: 'NotAuthorizedException',
        485: 'TooManyRequestsException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Deletes an IdP for a user pool.',
        operationId: 'DeleteIdentityProvider',
      },
    },
  )
