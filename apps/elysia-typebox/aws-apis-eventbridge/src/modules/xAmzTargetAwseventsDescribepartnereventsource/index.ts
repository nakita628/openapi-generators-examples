import { Elysia } from 'elysia'
import {
  DescribePartnerEventSourceRequestSchema,
  DescribePartnerEventSourceResponseSchema,
  EventSourceNameSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDescribepartnereventsourceModel } from './model'

export const xAmzTargetAwseventsDescribepartnereventsource = new Elysia()
  .model({
    DescribePartnerEventSourceRequest: DescribePartnerEventSourceRequestSchema,
    DescribePartnerEventSourceResponse: DescribePartnerEventSourceResponseSchema,
    EventSourceName: EventSourceNameSchema,
    InternalException: InternalExceptionSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DescribePartnerEventSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDescribepartnereventsourceModel.DescribePartnerEventSourceHeaders,
    body: 'DescribePartnerEventSourceRequest',
    response: {
      200: 'DescribePartnerEventSourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
      482: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        'An SaaS partner can use this operation to list details about a partner event source that they have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web Services customers can use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_DescribeEventSource.html">DescribeEventSource</a> to see details about a partner event source that is shared with them.',
      operationId: 'DescribePartnerEventSource',
    },
  })
