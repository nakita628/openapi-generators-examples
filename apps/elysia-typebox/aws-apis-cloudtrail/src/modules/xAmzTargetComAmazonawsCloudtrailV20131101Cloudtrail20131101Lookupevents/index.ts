import { Elysia } from 'elysia'
import {
  DateSchema,
  EventSchema,
  EventCategorySchema,
  EventsListSchema,
  InvalidEventCategoryExceptionSchema,
  InvalidLookupAttributesExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidTimeRangeExceptionSchema,
  LookupAttributeSchema,
  LookupAttributeKeySchema,
  LookupAttributeValueSchema,
  LookupAttributesListSchema,
  LookupEventsRequestSchema,
  LookupEventsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OperationNotPermittedExceptionSchema,
  ResourceSchema,
  ResourceListSchema,
  StringSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101LookupeventsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Lookupevents = new Elysia()
  .model({
    Date: DateSchema,
    Event: EventSchema,
    EventCategory: EventCategorySchema,
    EventsList: EventsListSchema,
    InvalidEventCategoryException: InvalidEventCategoryExceptionSchema,
    InvalidLookupAttributesException: InvalidLookupAttributesExceptionSchema,
    InvalidMaxResultsException: InvalidMaxResultsExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidTimeRangeException: InvalidTimeRangeExceptionSchema,
    LookupAttribute: LookupAttributeSchema,
    LookupAttributeKey: LookupAttributeKeySchema,
    LookupAttributeValue: LookupAttributeValueSchema,
    LookupAttributesList: LookupAttributesListSchema,
    LookupEventsRequest: LookupEventsRequestSchema,
    LookupEventsResponse: LookupEventsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    Resource: ResourceSchema,
    ResourceList: ResourceListSchema,
    String: StringSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.LookupEvents',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101LookupeventsModel.LookupEventsQuery,
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101LookupeventsModel.LookupEventsHeaders,
      body: 'LookupEventsRequest',
      response: {
        200: 'LookupEventsResponse',
        480: 'InvalidLookupAttributesException',
        481: 'InvalidTimeRangeException',
        482: 'InvalidMaxResultsException',
        483: 'InvalidNextTokenException',
        484: 'InvalidEventCategoryException',
        485: 'UnsupportedOperationException',
        486: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Looks up <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-management-events">management events</a> or <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-insights-events">CloudTrail Insights events</a> that are captured by CloudTrail. You can look up events that occurred in a region within the last 90 days. Lookup supports the following attributes for management events:</p> <ul> <li> <p>Amazon Web Services access key</p> </li> <li> <p>Event ID</p> </li> <li> <p>Event name</p> </li> <li> <p>Event source</p> </li> <li> <p>Read only</p> </li> <li> <p>Resource name</p> </li> <li> <p>Resource type</p> </li> <li> <p>User name</p> </li> </ul> <p>Lookup supports the following attributes for Insights events:</p> <ul> <li> <p>Event ID</p> </li> <li> <p>Event name</p> </li> <li> <p>Event source</p> </li> </ul> <p>All attributes are optional. The default number of results returned is 50, with a maximum of 50 possible. The response includes a token that you can use to get the next page of results.</p> <important> <p>The rate of lookup requests is limited to two per second, per account, per region. If this limit is exceeded, a throttling error occurs.</p> </important>',
        operationId: 'LookupEvents',
      },
    },
  )
