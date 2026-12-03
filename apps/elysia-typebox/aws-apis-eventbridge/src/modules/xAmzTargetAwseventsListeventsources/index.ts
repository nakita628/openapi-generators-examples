import { Elysia } from 'elysia'
import {
  EventSourceSchema,
  EventSourceListSchema,
  EventSourceNamePrefixSchema,
  EventSourceStateSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListEventSourcesRequestSchema,
  ListEventSourcesResponseSchema,
  NextTokenSchema,
  OperationDisabledExceptionSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListeventsourcesModel } from './model'

export const xAmzTargetAwseventsListeventsources = new Elysia()
  .model({
    EventSource: EventSourceSchema,
    EventSourceList: EventSourceListSchema,
    EventSourceNamePrefix: EventSourceNamePrefixSchema,
    EventSourceState: EventSourceStateSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListEventSourcesRequest: ListEventSourcesRequestSchema,
    ListEventSourcesResponse: ListEventSourcesResponseSchema,
    NextToken: NextTokenSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListEventSources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListeventsourcesModel.ListEventSourcesHeaders,
    body: 'ListEventSourcesRequest',
    response: {
      200: 'ListEventSourcesResponse',
      480: 'InternalException',
      481: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        'You can use this to see all the partner event sources that have been shared with your Amazon Web Services account. For more information about partner event sources, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateEventBus.html">CreateEventBus</a>.',
      operationId: 'ListEventSources',
    },
  })
