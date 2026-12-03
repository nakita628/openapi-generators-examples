import { Elysia } from 'elysia'
import {
  DeleteStoredQueryRequestSchema,
  DeleteStoredQueryResponseSchema,
  QueryNameSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeletestoredqueryModel } from './model'

export const xAmzTargetStarlingdoveserviceDeletestoredquery = new Elysia()
  .model({
    DeleteStoredQueryRequest: DeleteStoredQueryRequestSchema,
    DeleteStoredQueryResponse: DeleteStoredQueryResponseSchema,
    QueryName: QueryNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.DeleteStoredQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceDeletestoredqueryModel.DeleteStoredQueryHeaders,
    body: 'DeleteStoredQueryRequest',
    response: {
      200: 'DeleteStoredQueryResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the stored query for a single Amazon Web Services account and a single Amazon Web Services Region.',
      operationId: 'DeleteStoredQuery',
    },
  })
