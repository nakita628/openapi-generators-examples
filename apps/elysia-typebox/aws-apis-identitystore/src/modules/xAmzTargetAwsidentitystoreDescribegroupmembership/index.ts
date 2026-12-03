import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeGroupMembershipRequestSchema,
  DescribeGroupMembershipResponseSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  MemberIdSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreDescribegroupmembershipModel } from './model'

export const xAmzTargetAwsidentitystoreDescribegroupmembership = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeGroupMembershipRequest: DescribeGroupMembershipRequestSchema,
    DescribeGroupMembershipResponse: DescribeGroupMembershipResponseSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    MemberId: MemberIdSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreDescribegroupmembershipModel.DescribeGroupMembershipHeaders,
    body: 'DescribeGroupMembershipRequest',
    response: {
      200: 'DescribeGroupMembershipResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves membership metadata and attributes from <code>MembershipId</code> in an identity store.',
      operationId: 'DescribeGroupMembership',
    },
  })
