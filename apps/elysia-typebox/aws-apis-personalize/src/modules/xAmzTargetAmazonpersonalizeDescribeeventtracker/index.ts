import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  ArnSchema,
  DateSchema,
  DescribeEventTrackerRequestSchema,
  DescribeEventTrackerResponseSchema,
  EventTrackerSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
  TrackingIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribeeventtrackerModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribeeventtracker = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    Arn: ArnSchema,
    Date: DateSchema,
    DescribeEventTrackerRequest: DescribeEventTrackerRequestSchema,
    DescribeEventTrackerResponse: DescribeEventTrackerResponseSchema,
    EventTracker: EventTrackerSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
    TrackingId: TrackingIdSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeEventTracker', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescribeeventtrackerModel.DescribeEventTrackerHeaders,
    body: 'DescribeEventTrackerRequest',
    response: {
      200: 'DescribeEventTrackerResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes an event tracker. The response includes the <code>trackingId</code> and <code>status</code> of the event tracker. For more information on event trackers, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a>.',
      operationId: 'DescribeEventTracker',
    },
  })
