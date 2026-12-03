import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteUserRequestSchema,
  DeleteUserResponseSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreDeleteuserModel } from './model'

export const xAmzTargetAwsidentitystoreDeleteuser = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteUserRequest: DeleteUserRequestSchema,
    DeleteUserResponse: DeleteUserResponseSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.DeleteUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreDeleteuserModel.DeleteUserHeaders,
    body: 'DeleteUserRequest',
    response: {
      200: 'DeleteUserResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'InternalServerException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a user within an identity store given <code>UserId</code>.',
      operationId: 'DeleteUser',
    },
  })
