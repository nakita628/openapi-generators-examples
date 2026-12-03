import { Elysia } from 'elysia'
import {
  ExecutorIdSchema,
  ExecutorStateSchema,
  ExecutorTypeSchema,
  ExecutorsSummarySchema,
  ExecutorsSummaryListSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListExecutorsRequestSchema,
  ListExecutorsResponseSchema,
  LongSchema,
  MaxListExecutorsCountSchema,
  ResourceNotFoundExceptionSchema,
  SessionIdSchema,
  SessionManagerTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListexecutorsModel } from './model'

export const xAmzTargetAmazonathenaListexecutors = new Elysia()
  .model({
    ExecutorId: ExecutorIdSchema,
    ExecutorState: ExecutorStateSchema,
    ExecutorType: ExecutorTypeSchema,
    ExecutorsSummary: ExecutorsSummarySchema,
    ExecutorsSummaryList: ExecutorsSummaryListSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListExecutorsRequest: ListExecutorsRequestSchema,
    ListExecutorsResponse: ListExecutorsResponseSchema,
    Long: LongSchema,
    MaxListExecutorsCount: MaxListExecutorsCountSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionId: SessionIdSchema,
    SessionManagerToken: SessionManagerTokenSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListExecutors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListexecutorsModel.ListExecutorsQuery,
    headers: XAmzTargetAmazonathenaListexecutorsModel.ListExecutorsHeaders,
    body: 'ListExecutorsRequest',
    response: {
      200: 'ListExecutorsResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Lists, in descending order, the executors that joined a session. Newer executors are listed first; older executors are listed later. The result can be optionally filtered by state.',
      operationId: 'ListExecutors',
    },
  })
