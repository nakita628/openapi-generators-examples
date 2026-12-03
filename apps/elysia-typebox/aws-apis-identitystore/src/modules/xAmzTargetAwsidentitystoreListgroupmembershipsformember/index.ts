import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GroupMembershipSchema,
  GroupMembershipsSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ListGroupMembershipsForMemberRequestSchema,
  ListGroupMembershipsForMemberResponseSchema,
  MaxResultsSchema,
  MemberIdSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreListgroupmembershipsformemberModel } from './model'

export const xAmzTargetAwsidentitystoreListgroupmembershipsformember = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GroupMembership: GroupMembershipSchema,
    GroupMemberships: GroupMembershipsSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListGroupMembershipsForMemberRequest: ListGroupMembershipsForMemberRequestSchema,
    ListGroupMembershipsForMemberResponse: ListGroupMembershipsForMemberResponseSchema,
    MaxResults: MaxResultsSchema,
    MemberId: MemberIdSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsidentitystoreListgroupmembershipsformemberModel.ListGroupMembershipsForMemberQuery,
      headers:
        XAmzTargetAwsidentitystoreListgroupmembershipsformemberModel.ListGroupMembershipsForMemberHeaders,
      body: 'ListGroupMembershipsForMemberRequest',
      response: {
        200: 'ListGroupMembershipsForMemberResponse',
        480: 'ResourceNotFoundException',
        481: 'ThrottlingException',
        482: 'AccessDeniedException',
        483: 'InternalServerException',
        484: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          'For the specified member in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.',
        operationId: 'ListGroupMembershipsForMember',
      },
    },
  )
