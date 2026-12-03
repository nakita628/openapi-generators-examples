import { Elysia } from 'elysia'
import {
  GroupArnSchema,
  GroupNameSchema,
  GroupSummarySchema,
  GroupSummaryListSchema,
  InternalServerExceptionSchema,
  ListGroupsResponseSchema,
  StringSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    GroupArn: GroupArnSchema,
    GroupName: GroupNameSchema,
    GroupSummary: GroupSummarySchema,
    GroupSummaryList: GroupSummaryListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListGroupsResponse: ListGroupsResponseSchema,
    String: StringSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/groups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.ListGroupsQuery,
    headers: GroupsModel.ListGroupsHeaders,
    body: GroupsModel.ListGroupsBody,
    response: {
      200: 'ListGroupsResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The groups from all Regions are returned.',
      operationId: 'ListGroups',
    },
  })
