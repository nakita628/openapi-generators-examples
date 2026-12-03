import { Elysia } from 'elysia'
import {
  GroupArnSchema,
  GroupNameSchema,
  GroupSummarySchema,
  GroupSummaryListSchema,
  InternalServerExceptionSchema,
  ListAssociatedGroupsResponseSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ResourceModel } from './model'

export const resource = new Elysia()
  .model({
    GroupArn: GroupArnSchema,
    GroupName: GroupNameSchema,
    GroupSummary: GroupSummarySchema,
    GroupSummaryList: GroupSummaryListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAssociatedGroupsResponse: ListAssociatedGroupsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/resource/:resourceArn/groups', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ResourceModel.ListAssociatedGroupsParams,
    query: ResourceModel.ListAssociatedGroupsQuery,
    headers: ResourceModel.ListAssociatedGroupsHeaders,
    body: ResourceModel.ListAssociatedGroupsBody,
    response: {
      200: 'ListAssociatedGroupsResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of the groups that the specified canary is associated with. The canary that you specify must be in the current Region.',
      operationId: 'ListAssociatedGroups',
    },
  })
