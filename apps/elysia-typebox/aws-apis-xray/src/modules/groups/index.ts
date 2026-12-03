import { Elysia } from 'elysia'
import {
  GetGroupsResultSchema,
  GroupSummarySchema,
  GroupSummaryListSchema,
  InsightsConfigurationSchema,
  InvalidRequestExceptionSchema,
  NullableBooleanSchema,
  StringSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    GetGroupsResult: GetGroupsResultSchema,
    GroupSummary: GroupSummarySchema,
    GroupSummaryList: GroupSummaryListSchema,
    InsightsConfiguration: InsightsConfigurationSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/Groups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.GetGroupsQuery,
    headers: GroupsModel.GetGroupsHeaders,
    body: GroupsModel.GetGroupsBody,
    response: { 200: 'GetGroupsResult', 480: 'InvalidRequestException', 481: 'ThrottledException' },
    detail: {
      tags: [],
      description: 'Retrieves all active group details.',
      operationId: 'GetGroups',
    },
  })
