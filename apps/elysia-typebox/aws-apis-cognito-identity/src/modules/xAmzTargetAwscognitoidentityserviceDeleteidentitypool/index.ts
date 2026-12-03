import { Elysia, t } from 'elysia'
import {
  DeleteIdentityPoolInputSchema,
  IdentityPoolIdSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceDeleteidentitypoolModel } from './model'

export const xAmzTargetAwscognitoidentityserviceDeleteidentitypool = new Elysia()
  .model({
    DeleteIdentityPoolInput: DeleteIdentityPoolInputSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceDeleteidentitypoolModel.DeleteIdentityPoolHeaders,
    body: 'DeleteIdentityPoolInput',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'TooManyRequestsException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an identity pool. Once a pool is deleted, users will not be able to authenticate with the pool.</p> <p>You must use AWS Developer credentials to call this API.</p>',
      operationId: 'DeleteIdentityPool',
    },
  })
