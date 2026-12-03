import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ChannelPriceInfoSchema,
  ErrorResponseContentSchema,
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
  SubscriptionFeatureSchema,
  SubscriptionInfoSchema,
  SubscriptionProfileSchema,
  TeamInfoSchema,
  UserLicenseInfoSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SubscriptionInfoSchema).array()) },
            'text/json': { schema: resolver(type(SubscriptionInfoSchema).array()) },
            'text/plain': { schema: resolver(type(SubscriptionInfoSchema).array()) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get infos of all available/managed subscriptions.',
      tags: ['Subscriptions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubscriptionInfoSchema) },
            'text/json': { schema: resolver(SubscriptionInfoSchema) },
            'text/plain': { schema: resolver(SubscriptionInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get infos of a specific subscription.',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ChannelPriceInfoSchema) },
            'text/json': { schema: resolver(ChannelPriceInfoSchema) },
            'text/plain': { schema: resolver(ChannelPriceInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Returns the subscription's channel price information.",
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SubscriptionFeatureSchema).array()) },
            'text/json': { schema: resolver(type(SubscriptionFeatureSchema).array()) },
            'text/plain': { schema: resolver(type(SubscriptionFeatureSchema).array()) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Returns the features of a specified subscription.',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrepaidBalanceInfoSchema) },
            'text/json': { schema: resolver(PrepaidBalanceInfoSchema) },
            'text/plain': { schema: resolver(PrepaidBalanceInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's current prepaid balance.",
      tags: ['Prepaid'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrepaidSettingsInfoSchema) },
            'text/json': { schema: resolver(PrepaidSettingsInfoSchema) },
            'text/plain': { schema: resolver(PrepaidSettingsInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's current prepaid settings.",
      tags: ['Prepaid'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrepaidSettingsInfoSchema) },
            'text/json': { schema: resolver(PrepaidSettingsInfoSchema) },
            'text/plain': { schema: resolver(PrepaidSettingsInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Update a subscription's current prepaid settings.",
      tags: ['Prepaid'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    validator('json', PrepaidSettingsInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PrepaidTransactionInfoSchema).array()) },
            'text/json': { schema: resolver(type(PrepaidTransactionInfoSchema).array()) },
            'text/plain': { schema: resolver(type(PrepaidTransactionInfoSchema).array()) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's prepaid transactions.",
      tags: ['Prepaid'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubscriptionInfoSchema) },
            'text/json': { schema: resolver(SubscriptionInfoSchema) },
            'text/plain': { schema: resolver(SubscriptionInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Updates a subscriptions profile.',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    validator('json', SubscriptionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TeamInfoSchema).array()) },
            'text/json': { schema: resolver(type(TeamInfoSchema).array()) },
            'text/plain': { schema: resolver(type(TeamInfoSchema).array()) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get infos for all teams of the subscription.',
      tags: ['Teams'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserLicenseInfoSchema) },
            'text/json': { schema: resolver(UserLicenseInfoSchema) },
            'text/plain': { schema: resolver(UserLicenseInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Gets a subscription's user licenses.",
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
