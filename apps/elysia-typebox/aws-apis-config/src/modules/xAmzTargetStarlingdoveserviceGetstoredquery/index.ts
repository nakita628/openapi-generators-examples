import { Elysia } from 'elysia'
import {
  GetStoredQueryRequestSchema,
  GetStoredQueryResponseSchema,
  QueryArnSchema,
  QueryDescriptionSchema,
  QueryExpressionSchema,
  QueryIdSchema,
  QueryNameSchema,
  ResourceNotFoundExceptionSchema,
  StoredQuerySchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetstoredqueryModel } from './model'

export const xAmzTargetStarlingdoveserviceGetstoredquery = new Elysia()
  .model({
    GetStoredQueryRequest: GetStoredQueryRequestSchema,
    GetStoredQueryResponse: GetStoredQueryResponseSchema,
    QueryArn: QueryArnSchema,
    QueryDescription: QueryDescriptionSchema,
    QueryExpression: QueryExpressionSchema,
    QueryId: QueryIdSchema,
    QueryName: QueryNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StoredQuery: StoredQuerySchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.GetStoredQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceGetstoredqueryModel.GetStoredQueryHeaders,
    body: 'GetStoredQueryRequest',
    response: {
      200: 'GetStoredQueryResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns the details of a specific stored query.',
      operationId: 'GetStoredQuery',
    },
  })
