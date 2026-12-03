import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  EntityStateSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  ListGroupMembersRequestSchema,
  ListGroupMembersResponseSchema,
  MaxResultsSchema,
  MemberSchema,
  MemberTypeSchema,
  MembersSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  StringSchema,
  TimestampSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListgroupmembersModel } from './model'

export const xAmzTargetWorkmailserviceListgroupmembers = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityState: EntityStateSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListGroupMembersRequest: ListGroupMembersRequestSchema,
    ListGroupMembersResponse: ListGroupMembersResponseSchema,
    MaxResults: MaxResultsSchema,
    Member: MemberSchema,
    MemberType: MemberTypeSchema,
    Members: MembersSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListGroupMembers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListgroupmembersModel.ListGroupMembersQuery,
    headers: XAmzTargetWorkmailserviceListgroupmembersModel.ListGroupMembersHeaders,
    body: 'ListGroupMembersRequest',
    response: {
      200: 'ListGroupMembersResponse',
      480: 'EntityNotFoundException',
      481: 'EntityStateException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Returns an overview of the members of a group. Users and groups can be members of a group.',
      operationId: 'ListGroupMembers',
    },
  })
