import { Elysia } from 'elysia'
import {
  DescribeEventTypesRequestSchema,
  DescribeEventTypesResponseSchema,
  EventTypeSchema,
  EventTypeCategoryList2Schema,
  EventTypeCodeListSchema,
  EventTypeFilterSchema,
  EventTypeListSchema,
  InvalidPaginationTokenSchema,
  UnsupportedLocaleSchema,
  EventTypeCategorySchema,
  EventTypeCodeSchema,
  LocaleSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceSchema,
  ServiceListSchema,
} from '../../components/schemas'
import { XAmzTargetAwshealth20160804DescribeeventtypesModel } from './model'

export const xAmzTargetAwshealth20160804Describeeventtypes = new Elysia()
  .model({
    DescribeEventTypesRequest: DescribeEventTypesRequestSchema,
    DescribeEventTypesResponse: DescribeEventTypesResponseSchema,
    EventType: EventTypeSchema,
    EventTypeCategoryList2: EventTypeCategoryList2Schema,
    EventTypeCodeList: EventTypeCodeListSchema,
    EventTypeFilter: EventTypeFilterSchema,
    EventTypeList: EventTypeListSchema,
    InvalidPaginationToken: InvalidPaginationTokenSchema,
    UnsupportedLocale: UnsupportedLocaleSchema,
    EventTypeCategory: EventTypeCategorySchema,
    EventTypeCode: EventTypeCodeSchema,
    Locale: LocaleSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Service: ServiceSchema,
    ServiceList: ServiceListSchema,
  })
  .post('/#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwshealth20160804DescribeeventtypesModel.DescribeEventTypesQuery,
    headers: XAmzTargetAwshealth20160804DescribeeventtypesModel.DescribeEventTypesHeaders,
    body: 'DescribeEventTypesRequest',
    response: {
      200: 'DescribeEventTypesResponse',
      480: 'InvalidPaginationToken',
      481: 'UnsupportedLocale',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the event types that meet the specified filter criteria. You can use this API operation to find information about the Health event, such as the category, Amazon Web Services service, and event code. The metadata for each event appears in the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventType.html">EventType</a> object. </p> <p>If you don\'t specify a filter criteria, the API operation returns all event types, in no particular order. </p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
      operationId: 'DescribeEventTypes',
    },
  })
