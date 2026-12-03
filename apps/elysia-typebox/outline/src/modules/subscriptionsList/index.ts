import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SubscriptionSchema,
} from '../../components/schemas'
import { SubscriptionsListModel } from './model'

export const subscriptionsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Subscription: SubscriptionSchema,
  })
  .post('/subscriptions.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: SubscriptionsListModel.subscriptionsListBody,
    response: {
      200: SubscriptionsListModel.subscriptionsListResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: SubscriptionsListModel.subscriptionsListResponse429,
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'List subscriptions',
      description:
        "List the authenticated user's subscriptions for a given document or collection.",
      operationId: 'subscriptionsList',
    },
  })
