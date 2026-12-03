import { Elysia, t } from 'elysia'
import {
  BroadcasterSubscriptionSchema,
  CheckUserSubscriptionResponseSchema,
  GetBroadcasterSubscriptionsResponseSchema,
  UserSubscriptionSchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    BroadcasterSubscription: BroadcasterSubscriptionSchema,
    CheckUserSubscriptionResponse: CheckUserSubscriptionResponseSchema,
    GetBroadcasterSubscriptionsResponse: GetBroadcasterSubscriptionsResponseSchema,
    UserSubscription: UserSubscriptionSchema,
  })
  .get('/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.getBroadcasterSubscriptionsQuery,
    response: { 200: 'GetBroadcasterSubscriptionsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Gets a list of users that subscribe to the specified broadcaster.',
      description:
        'Gets a list of users that subscribe to the specified broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:subscriptions** scope.\n\nA Twitch extensions may use an app access token if the broadcaster has granted the **channel:read:subscriptions** scope from within the Twitch Extensions manager.',
      operationId: 'get-broadcaster-subscriptions',
      security: [{ twitch_auth: ['channel:read:subscriptions'] }],
    },
  })
  .get('/subscriptions/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.checkUserSubscriptionQuery,
    response: { 200: 'CheckUserSubscriptionResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Checks whether the user subscribes to the broadcaster’s channel.',
      description:
        'Checks whether the user subscribes to the broadcaster’s channel.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:subscriptions** scope.',
      operationId: 'check-user-subscription',
      security: [{ twitch_auth: ['user:read:subscriptions'] }],
    },
  })
