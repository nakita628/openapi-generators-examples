import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListOperationsMaxResultsSchema,
  ListOperationsRequestSchema,
  ListOperationsResponseSchema,
  OperationStatusSchema,
  OperationSummarySchema,
  OperationSummaryListSchema,
  OperationTypeSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  UUIDSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerListoperationsModel } from './model'

export const xAmzTargetApprunnerListoperations = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListOperationsMaxResults: ListOperationsMaxResultsSchema,
    ListOperationsRequest: ListOperationsRequestSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    OperationStatus: OperationStatusSchema,
    OperationSummary: OperationSummarySchema,
    OperationSummaryList: OperationSummaryListSchema,
    OperationType: OperationTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UUID: UUIDSchema,
  })
  .post('/#X-Amz-Target=AppRunner.ListOperations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetApprunnerListoperationsModel.ListOperationsQuery,
    headers: XAmzTargetApprunnerListoperationsModel.ListOperationsHeaders,
    body: 'ListOperationsRequest',
    response: {
      200: 'ListOperationsResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Return a list of operations that occurred on an App Runner service.</p> <p>The resulting list of <a>OperationSummary</a> objects is sorted in reverse chronological order. The first object on the list represents the last started operation.</p>',
      operationId: 'ListOperations',
    },
  })
