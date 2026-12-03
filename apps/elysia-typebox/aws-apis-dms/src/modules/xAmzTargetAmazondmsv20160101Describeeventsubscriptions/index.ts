import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeEventSubscriptionsMessageSchema,
  DescribeEventSubscriptionsResponseSchema,
  EventCategoriesListSchema,
  EventSubscriptionSchema,
  EventSubscriptionsListSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  ResourceNotFoundFaultSchema,
  SourceIdsListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeeventsubscriptionsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeeventsubscriptions = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeEventSubscriptionsMessage: DescribeEventSubscriptionsMessageSchema,
    DescribeEventSubscriptionsResponse: DescribeEventSubscriptionsResponseSchema,
    EventCategoriesList: EventCategoriesListSchema,
    EventSubscription: EventSubscriptionSchema,
    EventSubscriptionsList: EventSubscriptionsListSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    SourceIdsList: SourceIdsListSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribeeventsubscriptionsModel.DescribeEventSubscriptionsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribeeventsubscriptionsModel.DescribeEventSubscriptionsHeaders,
      body: 'DescribeEventSubscriptionsMessage',
      response: { 200: 'DescribeEventSubscriptionsResponse', 480: 'ResourceNotFoundFault' },
      detail: {
        tags: [],
        description:
          '<p>Lists all the event subscriptions for a customer account. The description of a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>. </p> <p>If you specify <code>SubscriptionName</code>, this action lists the description for that subscription.</p>',
        operationId: 'DescribeEventSubscriptions',
      },
    },
  )
