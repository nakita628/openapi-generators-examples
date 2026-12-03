import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  getSubscriptionsSubscriptionIdHandler,
  getSubscriptionsSubscriptionIdChannelPricesHandler,
  getSubscriptionsSubscriptionIdFeaturesHandler,
  getSubscriptionsSubscriptionIdPrepaidBalanceHandler,
  getSubscriptionsSubscriptionIdPrepaidSettingsHandler,
  putSubscriptionsSubscriptionIdPrepaidSettingsHandler,
  getSubscriptionsSubscriptionIdPrepaidTransactionsHandler,
  putSubscriptionsSubscriptionIdProfileHandler,
  getSubscriptionsSubscriptionIdTeamsHandler,
  getSubscriptionsSubscriptionIdUserLicensesHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId',
    getSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    getSubscriptionsSubscriptionIdChannelPricesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    getSubscriptionsSubscriptionIdFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    getSubscriptionsSubscriptionIdPrepaidBalanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    getSubscriptionsSubscriptionIdPrepaidSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    putSubscriptionsSubscriptionIdPrepaidSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    getSubscriptionsSubscriptionIdPrepaidTransactionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    putSubscriptionsSubscriptionIdProfileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    getSubscriptionsSubscriptionIdTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    getSubscriptionsSubscriptionIdUserLicensesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
