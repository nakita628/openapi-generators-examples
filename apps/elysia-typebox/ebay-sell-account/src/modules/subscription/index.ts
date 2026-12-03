import { Elysia, t } from 'elysia'
import {
  SubscriptionSchema,
  SubscriptionResponseSchema,
  TimeDurationSchema,
} from '../../components/schemas'
import { SubscriptionModel } from './model'

export const subscription = new Elysia()
  .model({
    Subscription: SubscriptionSchema,
    SubscriptionResponse: SubscriptionResponseSchema,
    TimeDuration: TimeDurationSchema,
  })
  .get('/subscription', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscriptionModel.getSubscriptionQuery,
    response: { 200: 'SubscriptionResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['subscription'],
      description:
        'This method retrieves a list of subscriptions associated with the seller account.',
      operationId: 'getSubscription',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
    },
  })
