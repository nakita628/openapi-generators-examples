import { Elysia } from 'elysia'
import {
  DateSchema,
  EngineVersionSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListWorkGroupsInputSchema,
  ListWorkGroupsOutputSchema,
  MaxWorkGroupsCountSchema,
  NameStringSchema,
  TokenSchema,
  WorkGroupDescriptionStringSchema,
  WorkGroupNameSchema,
  WorkGroupStateSchema,
  WorkGroupSummarySchema,
  WorkGroupsListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListworkgroupsModel } from './model'

export const xAmzTargetAmazonathenaListworkgroups = new Elysia()
  .model({
    Date: DateSchema,
    EngineVersion: EngineVersionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListWorkGroupsInput: ListWorkGroupsInputSchema,
    ListWorkGroupsOutput: ListWorkGroupsOutputSchema,
    MaxWorkGroupsCount: MaxWorkGroupsCountSchema,
    NameString: NameStringSchema,
    Token: TokenSchema,
    WorkGroupDescriptionString: WorkGroupDescriptionStringSchema,
    WorkGroupName: WorkGroupNameSchema,
    WorkGroupState: WorkGroupStateSchema,
    WorkGroupSummary: WorkGroupSummarySchema,
    WorkGroupsList: WorkGroupsListSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListWorkGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListworkgroupsModel.ListWorkGroupsQuery,
    headers: XAmzTargetAmazonathenaListworkgroupsModel.ListWorkGroupsHeaders,
    body: 'ListWorkGroupsInput',
    response: {
      200: 'ListWorkGroupsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Lists available workgroups for the account.',
      operationId: 'ListWorkGroups',
    },
  })
