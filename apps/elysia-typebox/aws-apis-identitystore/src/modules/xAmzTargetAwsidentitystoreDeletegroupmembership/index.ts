import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteGroupMembershipRequestSchema,
  DeleteGroupMembershipResponseSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreDeletegroupmembershipModel } from './model'

export const xAmzTargetAwsidentitystoreDeletegroupmembership = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteGroupMembershipRequest: DeleteGroupMembershipRequestSchema,
    DeleteGroupMembershipResponse: DeleteGroupMembershipResponseSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreDeletegroupmembershipModel.DeleteGroupMembershipHeaders,
    body: 'DeleteGroupMembershipRequest',
    response: {
      200: 'DeleteGroupMembershipResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'InternalServerException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Delete a membership within a group given <code>MembershipId</code>.',
      operationId: 'DeleteGroupMembership',
    },
  })
