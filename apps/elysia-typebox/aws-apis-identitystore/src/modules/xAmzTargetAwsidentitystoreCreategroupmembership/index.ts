import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateGroupMembershipRequestSchema,
  CreateGroupMembershipResponseSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  MemberIdSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreCreategroupmembershipModel } from './model'

export const xAmzTargetAwsidentitystoreCreategroupmembership = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateGroupMembershipRequest: CreateGroupMembershipRequestSchema,
    CreateGroupMembershipResponse: CreateGroupMembershipResponseSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    MemberId: MemberIdSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.CreateGroupMembership', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreCreategroupmembershipModel.CreateGroupMembershipHeaders,
    body: 'CreateGroupMembershipRequest',
    response: {
      200: 'CreateGroupMembershipResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'InternalServerException',
      485: 'ValidationException',
      486: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a relationship between a member and a group. The following identifiers must be specified: <code>GroupId</code>, <code>IdentityStoreId</code>, and <code>MemberId</code>.',
      operationId: 'CreateGroupMembership',
    },
  })
