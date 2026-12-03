import { Elysia } from 'elysia'
import {
  DescribeEventSourceRequestSchema,
  DescribeEventSourceResponseSchema,
  EventSourceNameSchema,
  EventSourceStateSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDescribeeventsourceModel } from './model'

export const xAmzTargetAwseventsDescribeeventsource = new Elysia()
  .model({
    DescribeEventSourceRequest: DescribeEventSourceRequestSchema,
    DescribeEventSourceResponse: DescribeEventSourceResponseSchema,
    EventSourceName: EventSourceNameSchema,
    EventSourceState: EventSourceStateSchema,
    InternalException: InternalExceptionSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DescribeEventSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDescribeeventsourceModel.DescribeEventSourceHeaders,
    body: 'DescribeEventSourceRequest',
    response: {
      200: 'DescribeEventSourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
      482: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        'This operation lists details about a partner event source that is shared with your account.',
      operationId: 'DescribeEventSource',
    },
  })
