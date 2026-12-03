import { Elysia } from 'elysia'
import {
  DescribeEventsMessageSchema,
  DescribeEventsResponseSchema,
  EventSchema,
  EventCategoriesListSchema,
  EventListSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  SourceTypeSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeeventsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeevents = new Elysia()
  .model({
    DescribeEventsMessage: DescribeEventsMessageSchema,
    DescribeEventsResponse: DescribeEventsResponseSchema,
    Event: EventSchema,
    EventCategoriesList: EventCategoriesListSchema,
    EventList: EventListSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    SourceType: SourceTypeSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DescribeEvents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazondmsv20160101DescribeeventsModel.DescribeEventsQuery,
    headers: XAmzTargetAmazondmsv20160101DescribeeventsModel.DescribeEventsHeaders,
    body: 'DescribeEventsMessage',
    response: { 200: 'DescribeEventsResponse' },
    detail: {
      tags: [],
      description:
        ' Lists events for a given source identifier and source type. You can also specify a start and end time. For more information on DMS events, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
      operationId: 'DescribeEvents',
    },
  })
