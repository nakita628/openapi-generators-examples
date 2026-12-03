import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanSchema,
  ListStreamSessionsResponseSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  StreamIdSchema,
  StreamSessionListSchema,
  StreamSessionSummarySchema,
  TimeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListstreamsessionsModel } from './model'

export const liststreamsessions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    ListStreamSessionsResponse: ListStreamSessionsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamId: StreamIdSchema,
    StreamSessionList: StreamSessionListSchema,
    StreamSessionSummary: StreamSessionSummarySchema,
    Time: TimeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListStreamSessions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListstreamsessionsModel.ListStreamSessionsQuery,
    headers: ListstreamsessionsModel.ListStreamSessionsHeaders,
    body: ListstreamsessionsModel.ListStreamSessionsBody,
    response: {
      200: 'ListStreamSessionsResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Gets a summary of current and previous streams for a specified channel in your account, in the AWS region where the API request is processed.',
      operationId: 'ListStreamSessions',
    },
  })
