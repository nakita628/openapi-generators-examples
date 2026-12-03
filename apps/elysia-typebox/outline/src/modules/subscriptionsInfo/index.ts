import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  SubscriptionSchema,
} from '../../components/schemas'
import { SubscriptionsInfoModel } from './model'

export const subscriptionsInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Subscription: SubscriptionSchema,
  })
  .post('/subscriptions.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: SubscriptionsInfoModel.subscriptionsInfoBody,
    response: {
      200: SubscriptionsInfoModel.subscriptionsInfoResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: SubscriptionsInfoModel.subscriptionsInfoResponse429,
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription',
      description:
        "Retrieve the authenticated user's subscription for a specific document or collection, if one exists.",
      operationId: 'subscriptionsInfo',
    },
  })
