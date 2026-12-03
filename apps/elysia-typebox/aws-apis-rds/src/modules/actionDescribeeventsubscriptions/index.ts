import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeeventsubscriptionsModel } from './model'

export const actionDescribeeventsubscriptions = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeEventSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventsubscriptionsModel.GET_DescribeEventSubscriptionsQuery,
    headers: ActionDescribeeventsubscriptionsModel.GET_DescribeEventSubscriptionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>.</p> <p>If you specify a <code>SubscriptionName</code>, lists the description for that subscription.</p>',
      operationId: 'GET_DescribeEventSubscriptions',
    },
  })
  .post('/#Action=DescribeEventSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventsubscriptionsModel.POST_DescribeEventSubscriptionsQuery,
    headers: ActionDescribeeventsubscriptionsModel.POST_DescribeEventSubscriptionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>.</p> <p>If you specify a <code>SubscriptionName</code>, lists the description for that subscription.</p>',
      operationId: 'POST_DescribeEventSubscriptions',
    },
  })
