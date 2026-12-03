import { Elysia } from 'elysia'
import {
  DateSchema,
  DescriptionStringSchema,
  EngineVersionSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListSessionsRequestSchema,
  ListSessionsResponseSchema,
  MaxSessionsCountSchema,
  NameStringSchema,
  ResourceNotFoundExceptionSchema,
  SessionIdSchema,
  SessionManagerTokenSchema,
  SessionStateSchema,
  SessionStatusSchema,
  SessionSummarySchema,
  SessionsListSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListsessionsModel } from './model'

export const xAmzTargetAmazonathenaListsessions = new Elysia()
  .model({
    Date: DateSchema,
    DescriptionString: DescriptionStringSchema,
    EngineVersion: EngineVersionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListSessionsRequest: ListSessionsRequestSchema,
    ListSessionsResponse: ListSessionsResponseSchema,
    MaxSessionsCount: MaxSessionsCountSchema,
    NameString: NameStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionId: SessionIdSchema,
    SessionManagerToken: SessionManagerTokenSchema,
    SessionState: SessionStateSchema,
    SessionStatus: SessionStatusSchema,
    SessionSummary: SessionSummarySchema,
    SessionsList: SessionsListSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListSessions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListsessionsModel.ListSessionsQuery,
    headers: XAmzTargetAmazonathenaListsessionsModel.ListSessionsHeaders,
    body: 'ListSessionsRequest',
    response: {
      200: 'ListSessionsResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Lists the sessions in a workgroup that are in an active state like <code>CREATING</code>, <code>CREATED</code>, <code>IDLE</code>, or <code>BUSY</code>. Newer sessions are listed first; older sessions are listed later.',
      operationId: 'ListSessions',
    },
  })
