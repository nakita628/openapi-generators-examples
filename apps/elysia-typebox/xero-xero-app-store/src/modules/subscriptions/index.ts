import { Elysia } from 'elysia'
import {
  CreateUsageRecordSchema,
  PlanSchema,
  PriceSchema,
  ProblemDetailsSchema,
  ProductSchema,
  SubscriptionSchema,
  SubscriptionItemSchema,
  UpdateUsageRecordSchema,
  UsageRecordSchema,
  UsageRecordsListSchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    CreateUsageRecord: CreateUsageRecordSchema,
    Plan: PlanSchema,
    Price: PriceSchema,
    ProblemDetails: ProblemDetailsSchema,
    Product: ProductSchema,
    Subscription: SubscriptionSchema,
    SubscriptionItem: SubscriptionItemSchema,
    UpdateUsageRecord: UpdateUsageRecordSchema,
    UsageRecord: UsageRecordSchema,
    UsageRecordsList: UsageRecordsListSchema,
  })
  .get('/subscriptions/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionParams,
    response: { 200: 'Subscription', 404: 'ProblemDetails' },
    detail: {
      tags: ['AppStore'],
      summary: 'Retrieves a subscription for a given subscriptionId',
      operationId: 'getSubscription',
      security: [{ OAuth2: ['marketplace.billing'] }],
    },
  })
  .post(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SubscriptionsModel.postUsageRecordsParams,
      headers: SubscriptionsModel.postUsageRecordsHeaders,
      body: 'CreateUsageRecord',
      response: { 200: 'UsageRecord', 404: 'ProblemDetails' },
      detail: {
        tags: ['AppStore'],
        summary: 'Send metered usage belonging to this subscription and subscription item',
        operationId: 'postUsageRecords',
        security: [{ OAuth2: ['marketplace.billing'] }],
      },
    },
  )
  .put(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records/:usageRecordId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SubscriptionsModel.putUsageRecordsParams,
      headers: SubscriptionsModel.putUsageRecordsHeaders,
      body: 'UpdateUsageRecord',
      response: { 200: 'UsageRecord', 404: 'ProblemDetails' },
      detail: {
        tags: ['AppStore'],
        summary:
          'Update and existing metered usage belonging to this subscription and subscription item',
        operationId: 'putUsageRecords',
        security: [{ OAuth2: ['marketplace.billing'] }],
      },
    },
  )
  .get('/subscriptions/:subscriptionId/usage-records', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getUsageRecordsParams,
    response: { 200: 'UsageRecordsList', 404: 'ProblemDetails' },
    detail: {
      tags: ['AppStore'],
      summary: 'Gets all usage records related to the subscription',
      operationId: 'getUsageRecords',
      security: [{ OAuth2: ['marketplace.billing'] }],
    },
  })
