import { Elysia } from 'elysia'
import {
  DeleteIdentitiesInputSchema,
  DeleteIdentitiesResponseSchema,
  ErrorCodeSchema,
  IdentityIdSchema,
  IdentityIdListSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnprocessedIdentityIdSchema,
  UnprocessedIdentityIdListSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceDeleteidentitiesModel } from './model'

export const xAmzTargetAwscognitoidentityserviceDeleteidentities = new Elysia()
  .model({
    DeleteIdentitiesInput: DeleteIdentitiesInputSchema,
    DeleteIdentitiesResponse: DeleteIdentitiesResponseSchema,
    ErrorCode: ErrorCodeSchema,
    IdentityId: IdentityIdSchema,
    IdentityIdList: IdentityIdListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnprocessedIdentityId: UnprocessedIdentityIdSchema,
    UnprocessedIdentityIdList: UnprocessedIdentityIdListSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceDeleteidentitiesModel.DeleteIdentitiesHeaders,
    body: 'DeleteIdentitiesInput',
    response: {
      200: 'DeleteIdentitiesResponse',
      480: 'InvalidParameterException',
      481: 'TooManyRequestsException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes identities from an identity pool. You can specify a list of 1-60 identities that you want to delete.</p> <p>You must use AWS Developer credentials to call this API.</p>',
      operationId: 'DeleteIdentities',
    },
  })
