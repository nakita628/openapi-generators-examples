import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GroupMembershipSchema,
  GroupMembershipsSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ListGroupMembershipsRequestSchema,
  ListGroupMembershipsResponseSchema,
  MaxResultsSchema,
  MemberIdSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreListgroupmembershipsModel } from './model'

export const xAmzTargetAwsidentitystoreListgroupmemberships = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GroupMembership: GroupMembershipSchema,
    GroupMemberships: GroupMembershipsSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListGroupMembershipsRequest: ListGroupMembershipsRequestSchema,
    ListGroupMembershipsResponse: ListGroupMembershipsResponseSchema,
    MaxResults: MaxResultsSchema,
    MemberId: MemberIdSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.ListGroupMemberships', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsidentitystoreListgroupmembershipsModel.ListGroupMembershipsQuery,
    headers: XAmzTargetAwsidentitystoreListgroupmembershipsModel.ListGroupMembershipsHeaders,
    body: 'ListGroupMembershipsRequest',
    response: {
      200: 'ListGroupMembershipsResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'For the specified group in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.',
      operationId: 'ListGroupMemberships',
    },
  })
