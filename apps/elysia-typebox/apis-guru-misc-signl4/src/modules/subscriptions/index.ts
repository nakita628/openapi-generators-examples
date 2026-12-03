import { Elysia } from 'elysia'
import {
  ChannelPriceInfoSchema,
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
  SubscriptionFeatureSchema,
  SubscriptionInfoSchema,
  SubscriptionProfileSchema,
  TeamInfoSchema,
  UserLicenseInfoSchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    ChannelPriceInfo: ChannelPriceInfoSchema,
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    PrepaidBalanceInfo: PrepaidBalanceInfoSchema,
    PrepaidSettingsInfo: PrepaidSettingsInfoSchema,
    PrepaidTransactionInfo: PrepaidTransactionInfoSchema,
    SubscriptionFeature: SubscriptionFeatureSchema,
    SubscriptionInfo: SubscriptionInfoSchema,
    SubscriptionProfile: SubscriptionProfileSchema,
    TeamInfo: TeamInfoSchema,
    UserLicenseInfo: UserLicenseInfoSchema,
  })
  .get('/subscriptions', () => { throw new Error('Not implemented') }, {
    response: {
      200: SubscriptionsModel.getSubscriptionsResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Get infos of all available/managed subscriptions.',
      operationId: 'getSubscriptions',
    },
  })
  .get('/subscriptions/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionsBySubscriptionIdParams,
    response: {
      200: 'SubscriptionInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Get infos of a specific subscription.',
      operationId: 'getSubscriptionsBySubscriptionId',
    },
  })
  .get('/subscriptions/:subscriptionId/channelPrices', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionsBySubscriptionIdChannelPricesParams,
    response: {
      200: 'ChannelPriceInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Subscriptions'],
      summary: "Returns the subscription's channel price information.",
      operationId: 'getSubscriptionsBySubscriptionIdChannelPrices',
    },
  })
  .get('/subscriptions/:subscriptionId/features', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionsBySubscriptionIdFeaturesParams,
    response: {
      200: SubscriptionsModel.getSubscriptionsBySubscriptionIdFeaturesResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Returns the features of a specified subscription.',
      operationId: 'getSubscriptionsBySubscriptionIdFeatures',
    },
  })
  .get('/subscriptions/:subscriptionId/prepaidBalance', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionsBySubscriptionIdPrepaidBalanceParams,
    response: {
      200: 'PrepaidBalanceInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Prepaid'],
      summary: "Get a subscription's current prepaid balance.",
      operationId: 'getSubscriptionsBySubscriptionIdPrepaidBalance',
    },
  })
  .get('/subscriptions/:subscriptionId/prepaidSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionsBySubscriptionIdPrepaidSettingsParams,
    response: {
      200: 'PrepaidSettingsInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Prepaid'],
      summary: "Get a subscription's current prepaid settings.",
      operationId: 'getSubscriptionsBySubscriptionIdPrepaidSettings',
    },
  })
  .put('/subscriptions/:subscriptionId/prepaidSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.putSubscriptionsBySubscriptionIdPrepaidSettingsParams,
    body: 'PrepaidSettingsInfo',
    response: {
      200: 'PrepaidSettingsInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Prepaid'],
      summary: "Update a subscription's current prepaid settings.",
      operationId: 'putSubscriptionsBySubscriptionIdPrepaidSettings',
    },
  })
  .get('/subscriptions/:subscriptionId/prepaidTransactions', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionsBySubscriptionIdPrepaidTransactionsParams,
    response: {
      200: SubscriptionsModel.getSubscriptionsBySubscriptionIdPrepaidTransactionsResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Prepaid'],
      summary: "Get a subscription's prepaid transactions.",
      operationId: 'getSubscriptionsBySubscriptionIdPrepaidTransactions',
    },
  })
  .put('/subscriptions/:subscriptionId/profile', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.putSubscriptionsBySubscriptionIdProfileParams,
    body: 'SubscriptionProfile',
    response: {
      200: 'SubscriptionInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Updates a subscriptions profile.',
      operationId: 'putSubscriptionsBySubscriptionIdProfile',
    },
  })
  .get('/subscriptions/:subscriptionId/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionsBySubscriptionIdTeamsParams,
    response: {
      200: SubscriptionsModel.getSubscriptionsBySubscriptionIdTeamsResponse200,
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get infos for all teams of the subscription.',
      operationId: 'getSubscriptionsBySubscriptionIdTeams',
    },
  })
  .get('/subscriptions/:subscriptionId/userLicenses', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionsBySubscriptionIdUserLicensesParams,
    response: {
      200: 'UserLicenseInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Subscriptions'],
      summary: "Gets a subscription's user licenses.",
      operationId: 'getSubscriptionsBySubscriptionIdUserLicenses',
    },
  })
