import { Elysia } from 'elysia'
import {
  ARNSchema,
  HierarchyGroupIdSchema,
  HierarchyGroupNameSchema,
  HierarchyGroupSummarySchema,
  HierarchyGroupSummaryListSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListUserHierarchyGroupsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { UserHierarchyGroupsSummaryModel } from './model'

export const userHierarchyGroupsSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    HierarchyGroupId: HierarchyGroupIdSchema,
    HierarchyGroupName: HierarchyGroupNameSchema,
    HierarchyGroupSummary: HierarchyGroupSummarySchema,
    HierarchyGroupSummaryList: HierarchyGroupSummaryListSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListUserHierarchyGroupsResponse: ListUserHierarchyGroupsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/user-hierarchy-groups-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UserHierarchyGroupsSummaryModel.ListUserHierarchyGroupsParams,
    query: UserHierarchyGroupsSummaryModel.ListUserHierarchyGroupsQuery,
    headers: UserHierarchyGroupsSummaryModel.ListUserHierarchyGroupsHeaders,
    response: {
      200: 'ListUserHierarchyGroupsResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides summary information about the hierarchy groups for the specified Amazon Connect instance.</p> <p>For more information about agent hierarchies, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/agent-hierarchy.html">Set Up Agent Hierarchies</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'ListUserHierarchyGroups',
    },
  })
