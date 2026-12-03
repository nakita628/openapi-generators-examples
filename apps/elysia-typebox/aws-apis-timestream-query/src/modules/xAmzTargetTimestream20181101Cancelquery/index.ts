import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CancelQueryRequestSchema,
  CancelQueryResponseSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  QueryIdSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101CancelqueryModel } from './model'

export const xAmzTargetTimestream20181101Cancelquery = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CancelQueryRequest: CancelQueryRequestSchema,
    CancelQueryResponse: CancelQueryResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    QueryId: QueryIdSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.CancelQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101CancelqueryModel.CancelQueryHeaders,
    body: 'CancelQueryRequest',
    response: {
      200: 'CancelQueryResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        ' Cancels a query that has been issued. Cancellation is provided only if the query has not completed running before the cancellation request was issued. Because cancellation is an idempotent operation, subsequent cancellation requests will return a <code>CancellationMessage</code>, indicating that the query has already been canceled. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.cancel-query.html">code sample</a> for details. ',
      operationId: 'CancelQuery',
    },
  })
