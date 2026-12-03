import { Elysia, t } from 'elysia'
import {
  ClientIdTypeSchema,
  ConcurrentModificationExceptionSchema,
  DeleteUserPoolClientRequestSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDeleteuserpoolclientModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDeleteuserpoolclient = new Elysia()
  .model({
    ClientIdType: ClientIdTypeSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteUserPoolClientRequest: DeleteUserPoolClientRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDeleteuserpoolclientModel.DeleteUserPoolClientHeaders,
      body: 'DeleteUserPoolClientRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'ConcurrentModificationException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Allows the developer to delete the user pool client.',
        operationId: 'DeleteUserPoolClient',
      },
    },
  )
