import { Elysia, t } from 'elysia'
import {
  ApiErrorResponseSchema,
  SubscriptionSchema,
  SubscriptionListSchema,
  SubscriptionRequestSchema,
  SubscriptionUpdateSchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    ApiErrorResponse: ApiErrorResponseSchema,
    Subscription: SubscriptionSchema,
    SubscriptionList: SubscriptionListSchema,
    SubscriptionRequest: SubscriptionRequestSchema,
    SubscriptionUpdate: SubscriptionUpdateSchema,
  })
  .get('/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.list_subscriptionsQuery,
    headers: SubscriptionsModel.list_subscriptionsHeaders,
    response: { 200: 'SubscriptionList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'List all subscriptions',
      operationId: 'list_subscriptions',
    },
  })
  .post('/subscriptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionsModel.add_subscriptionHeaders,
    body: 'SubscriptionRequest',
    response: { 200: 'SubscriptionList' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Add a subscription of a specific type',
      description: 'Create a new subscription to watch a tag and get notifications of changes',
      operationId: 'add_subscription',
    },
  })
  .get('/subscriptions/:subscriptionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.get_subscriptionParams,
    headers: SubscriptionsModel.get_subscriptionHeaders,
    response: { 200: 'SubscriptionList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Get a specific subscription set',
      operationId: 'get_subscription',
    },
  })
  .put('/subscriptions/:subscriptionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.update_subscriptionParams,
    headers: SubscriptionsModel.update_subscriptionHeaders,
    body: 'SubscriptionUpdate',
    response: { 200: 'SubscriptionList' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Update an existing and specific subscription',
      operationId: 'update_subscription',
    },
  })
  .delete('/subscriptions/:subscriptionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.delete_subscriptionParams,
    headers: SubscriptionsModel.delete_subscriptionHeaders,
    response: { 200: t.Void(), 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Delete subscriptions of a specific type',
      operationId: 'delete_subscription',
    },
  })
