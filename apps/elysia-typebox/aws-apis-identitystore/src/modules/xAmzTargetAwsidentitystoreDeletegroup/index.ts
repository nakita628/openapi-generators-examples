import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteGroupRequestSchema,
  DeleteGroupResponseSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreDeletegroupModel } from './model'

export const xAmzTargetAwsidentitystoreDeletegroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteGroupRequest: DeleteGroupRequestSchema,
    DeleteGroupResponse: DeleteGroupResponseSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.DeleteGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreDeletegroupModel.DeleteGroupHeaders,
    body: 'DeleteGroupRequest',
    response: {
      200: 'DeleteGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'InternalServerException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Delete a group within an identity store given <code>GroupId</code>.',
      operationId: 'DeleteGroup',
    },
  })
