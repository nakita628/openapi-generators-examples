import { Elysia } from 'elysia'
import {
  DescribeEventsRequestSchema,
  DescribeEventsResponseSchema,
  EventSchema,
  EventListSchema,
  IntegerOptionalSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  SourceTypeSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3DescribeeventsModel } from './model'

export const xAmzTargetAmazondaxv3Describeevents = new Elysia()
  .model({
    DescribeEventsRequest: DescribeEventsRequestSchema,
    DescribeEventsResponse: DescribeEventsResponseSchema,
    Event: EventSchema,
    EventList: EventListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    SourceType: SourceTypeSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.DescribeEvents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3DescribeeventsModel.DescribeEventsHeaders,
    body: 'DescribeEventsRequest',
    response: {
      200: 'DescribeEventsResponse',
      480: 'ServiceLinkedRoleNotFoundFault',
      481: 'InvalidParameterValueException',
      482: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns events related to DAX clusters and parameter groups. You can obtain events specific to a particular DAX cluster or parameter group by providing the name as a parameter.</p> <p>By default, only the events occurring within the last 24 hours are returned; however, you can retrieve up to 14 days' worth of events if necessary.</p>",
      operationId: 'DescribeEvents',
    },
  })
