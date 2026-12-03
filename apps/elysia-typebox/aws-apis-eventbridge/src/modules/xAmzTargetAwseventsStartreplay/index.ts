import { Elysia } from 'elysia'
import {
  ArnSchema,
  InternalExceptionSchema,
  InvalidEventPatternExceptionSchema,
  LimitExceededExceptionSchema,
  ReplayArnSchema,
  ReplayDescriptionSchema,
  ReplayDestinationSchema,
  ReplayDestinationFiltersSchema,
  ReplayNameSchema,
  ReplayStateSchema,
  ReplayStateReasonSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartReplayRequestSchema,
  StartReplayResponseSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsStartreplayModel } from './model'

export const xAmzTargetAwseventsStartreplay = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalException: InternalExceptionSchema,
    InvalidEventPatternException: InvalidEventPatternExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ReplayArn: ReplayArnSchema,
    ReplayDescription: ReplayDescriptionSchema,
    ReplayDestination: ReplayDestinationSchema,
    ReplayDestinationFilters: ReplayDestinationFiltersSchema,
    ReplayName: ReplayNameSchema,
    ReplayState: ReplayStateSchema,
    ReplayStateReason: ReplayStateReasonSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartReplayRequest: StartReplayRequestSchema,
    StartReplayResponse: StartReplayResponseSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.StartReplay', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsStartreplayModel.StartReplayHeaders,
    body: 'StartReplayRequest',
    response: {
      200: 'StartReplayResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceAlreadyExistsException',
      482: 'InvalidEventPatternException',
      483: 'LimitExceededException',
      484: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Starts the specified replay. Events are not necessarily replayed in the exact same order that they were added to the archive. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you specify an <code>EventStartTime</code> and an <code>EventEndTime</code> that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use <code>DescribeReplay</code> to determine the progress of a replay. The value returned for <code>EventLastReplayedTime</code> indicates the time within the specified time range associated with the last event replayed.',
      operationId: 'StartReplay',
    },
  })
