import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  QueryIdSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StopQueryRequestSchema,
  StopQueryResponseSchema,
  SuccessSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328StopqueryModel } from './model'

export const xAmzTargetLogs20140328Stopquery = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    QueryId: QueryIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StopQueryRequest: StopQueryRequestSchema,
    StopQueryResponse: StopQueryResponseSchema,
    Success: SuccessSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.StopQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328StopqueryModel.StopQueryHeaders,
    body: 'StopQueryRequest',
    response: {
      200: 'StopQueryResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Stops a CloudWatch Logs Insights query that is in progress. If the query has already ended, the operation returns an error indicating that the specified query is not running.',
      operationId: 'StopQuery',
    },
  })
