import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateEventTrackerRequestSchema,
  CreateEventTrackerResponseSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TooManyTagsExceptionSchema,
  TrackingIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeCreateeventtrackerModel } from './model'

export const xAmzTargetAmazonpersonalizeCreateeventtracker = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateEventTrackerRequest: CreateEventTrackerRequestSchema,
    CreateEventTrackerResponse: CreateEventTrackerResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    TrackingId: TrackingIdSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.CreateEventTracker', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeCreateeventtrackerModel.CreateEventTrackerHeaders,
    body: 'CreateEventTrackerRequest',
    response: {
      200: 'CreateEventTrackerResponse',
      480: 'InvalidInputException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'LimitExceededException',
      484: 'ResourceInUseException',
      485: 'TooManyTagsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an event tracker that you use when adding event data to a specified dataset group using the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.</p> <note> <p>Only one event tracker can be associated with a dataset group. You will get an error if you call <code>CreateEventTracker</code> using the same dataset group as an existing event tracker.</p> </note> <p>When you create an event tracker, the response includes a tracking ID, which you pass as a parameter when you use the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> operation. Amazon Personalize then appends the event data to the Interactions dataset of the dataset group you specify in your event tracker. </p> <p>The event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul> <p>To get the status of the event tracker, call <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeEventTracker.html">DescribeEventTracker</a>.</p> <note> <p>The event tracker must be in the ACTIVE state before using the tracking ID.</p> </note> <p class="title"> <b>Related APIs</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListEventTrackers.html">ListEventTrackers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeEventTracker.html">DescribeEventTracker</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DeleteEventTracker.html">DeleteEventTracker</a> </p> </li> </ul>',
      operationId: 'CreateEventTracker',
    },
  })
