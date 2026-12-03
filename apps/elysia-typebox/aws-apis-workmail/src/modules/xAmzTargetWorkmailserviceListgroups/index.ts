import { Elysia } from 'elysia'
import {
  EmailAddressSchema,
  EntityNotFoundExceptionSchema,
  EntityStateSchema,
  GroupSchema,
  GroupNameSchema,
  GroupsSchema,
  InvalidParameterExceptionSchema,
  ListGroupsRequestSchema,
  ListGroupsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  TimestampSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListgroupsModel } from './model'

export const xAmzTargetWorkmailserviceListgroups = new Elysia()
  .model({
    EmailAddress: EmailAddressSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityState: EntityStateSchema,
    Group: GroupSchema,
    GroupName: GroupNameSchema,
    Groups: GroupsSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListGroupsRequest: ListGroupsRequestSchema,
    ListGroupsResponse: ListGroupsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Timestamp: TimestampSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListgroupsModel.ListGroupsQuery,
    headers: XAmzTargetWorkmailserviceListgroupsModel.ListGroupsHeaders,
    body: 'ListGroupsRequest',
    response: {
      200: 'ListGroupsResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidParameterException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: "Returns summaries of the organization's groups.",
      operationId: 'ListGroups',
    },
  })
