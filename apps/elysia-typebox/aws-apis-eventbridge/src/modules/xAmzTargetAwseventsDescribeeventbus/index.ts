import { Elysia } from 'elysia'
import {
  DescribeEventBusRequestSchema,
  DescribeEventBusResponseSchema,
  EventBusNameOrArnSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDescribeeventbusModel } from './model'

export const xAmzTargetAwseventsDescribeeventbus = new Elysia()
  .model({
    DescribeEventBusRequest: DescribeEventBusRequestSchema,
    DescribeEventBusResponse: DescribeEventBusResponseSchema,
    EventBusNameOrArn: EventBusNameOrArnSchema,
    InternalException: InternalExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DescribeEventBus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDescribeeventbusModel.DescribeEventBusHeaders,
    body: 'DescribeEventBusRequest',
    response: {
      200: 'DescribeEventBusResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Displays details about an event bus in your account. This can include the external Amazon Web Services accounts that are permitted to write events to your default event bus, and the associated policy. For custom event buses and partner event buses, it displays the name, ARN, policy, state, and creation time.</p> <p> To enable your account to receive events from other accounts on its default event bus, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutPermission.html">PutPermission</a>.</p> <p>For more information about partner event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateEventBus.html">CreateEventBus</a>.</p>',
      operationId: 'DescribeEventBus',
    },
  })
