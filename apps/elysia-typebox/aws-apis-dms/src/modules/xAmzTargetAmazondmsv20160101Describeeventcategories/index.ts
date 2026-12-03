import { Elysia } from 'elysia'
import {
  DescribeEventCategoriesMessageSchema,
  DescribeEventCategoriesResponseSchema,
  EventCategoriesListSchema,
  EventCategoryGroupSchema,
  EventCategoryGroupListSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeeventcategoriesModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeeventcategories = new Elysia()
  .model({
    DescribeEventCategoriesMessage: DescribeEventCategoriesMessageSchema,
    DescribeEventCategoriesResponse: DescribeEventCategoriesResponseSchema,
    EventCategoriesList: EventCategoriesListSchema,
    EventCategoryGroup: EventCategoryGroupSchema,
    EventCategoryGroupList: EventCategoryGroupListSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101DescribeeventcategoriesModel.DescribeEventCategoriesHeaders,
    body: 'DescribeEventCategoriesMessage',
    response: { 200: 'DescribeEventCategoriesResponse' },
    detail: {
      tags: [],
      description:
        'Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
      operationId: 'DescribeEventCategories',
    },
  })
