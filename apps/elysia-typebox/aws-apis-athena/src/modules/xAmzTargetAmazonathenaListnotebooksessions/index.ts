import { Elysia } from 'elysia'
import {
  DateSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListNotebookSessionsRequestSchema,
  ListNotebookSessionsResponseSchema,
  MaxSessionsCountSchema,
  NotebookIdSchema,
  NotebookSessionSummarySchema,
  NotebookSessionsListSchema,
  ResourceNotFoundExceptionSchema,
  SessionIdSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListnotebooksessionsModel } from './model'

export const xAmzTargetAmazonathenaListnotebooksessions = new Elysia()
  .model({
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListNotebookSessionsRequest: ListNotebookSessionsRequestSchema,
    ListNotebookSessionsResponse: ListNotebookSessionsResponseSchema,
    MaxSessionsCount: MaxSessionsCountSchema,
    NotebookId: NotebookIdSchema,
    NotebookSessionSummary: NotebookSessionSummarySchema,
    NotebookSessionsList: NotebookSessionsListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionId: SessionIdSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListNotebookSessions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaListnotebooksessionsModel.ListNotebookSessionsHeaders,
    body: 'ListNotebookSessionsRequest',
    response: {
      200: 'ListNotebookSessionsResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Lists, in descending order, the sessions that have been created in a notebook that are in an active state like <code>CREATING</code>, <code>CREATED</code>, <code>IDLE</code> or <code>BUSY</code>. Newer sessions are listed first; older sessions are listed later.',
      operationId: 'ListNotebookSessions',
    },
  })
