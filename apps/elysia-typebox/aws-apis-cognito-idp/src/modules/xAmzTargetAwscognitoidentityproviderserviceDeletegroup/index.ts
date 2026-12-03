import { Elysia, t } from 'elysia'
import {
  DeleteGroupRequestSchema,
  GroupNameTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDeletegroupModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDeletegroup = new Elysia()
  .model({
    DeleteGroupRequest: DeleteGroupRequestSchema,
    GroupNameType: GroupNameTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityproviderserviceDeletegroupModel.DeleteGroupHeaders,
    body: 'DeleteGroupRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'TooManyRequestsException',
      483: 'NotAuthorizedException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a group.</p> <p>Calling this action requires developer credentials.</p>',
      operationId: 'DeleteGroup',
    },
  })
