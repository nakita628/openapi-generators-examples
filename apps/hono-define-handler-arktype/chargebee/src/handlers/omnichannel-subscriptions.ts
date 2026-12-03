import { Hono } from 'hono'
import {
  postOmnichannelSubscriptionsOmnichannelSubscriptionIdMoveHandler,
  getOmnichannelSubscriptionsOmnichannelSubscriptionIdHandler,
  getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactionsHandler,
  getOmnichannelSubscriptionsHandler,
} from '../routes'

export const omnichannelSubscriptionsHandler = new Hono()
  .post(
    '/omnichannel_subscriptions/:omnichannel-subscription-id/move',
    postOmnichannelSubscriptionsOmnichannelSubscriptionIdMoveHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/omnichannel_subscriptions/:omnichannel-subscription-id',
    getOmnichannelSubscriptionsOmnichannelSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/omnichannel_subscriptions/:omnichannel-subscription-id/omnichannel_transactions',
    getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/omnichannel_subscriptions',
    getOmnichannelSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
