import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  EventTrackerSummarySchema,
  EventTrackersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListEventTrackersRequestSchema,
  ListEventTrackersResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListeventtrackersModel } from './model'

export const xAmzTargetAmazonpersonalizeListeventtrackers = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    EventTrackerSummary: EventTrackerSummarySchema,
    EventTrackers: EventTrackersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListEventTrackersRequest: ListEventTrackersRequestSchema,
    ListEventTrackersResponse: ListEventTrackersResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListEventTrackers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListeventtrackersModel.ListEventTrackersQuery,
    headers: XAmzTargetAmazonpersonalizeListeventtrackersModel.ListEventTrackersHeaders,
    body: 'ListEventTrackersRequest',
    response: {
      200: 'ListEventTrackersResponse',
      480: 'InvalidInputException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Returns the list of event trackers associated with the account. The response provides the properties for each event tracker, including the Amazon Resource Name (ARN) and tracking ID. For more information on event trackers, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a>.',
      operationId: 'ListEventTrackers',
    },
  })
