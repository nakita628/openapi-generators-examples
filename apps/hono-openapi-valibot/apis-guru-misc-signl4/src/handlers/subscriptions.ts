import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(SubscriptionInfoSchema)) },
            'text/json': { schema: resolver(v.array(SubscriptionInfoSchema)) },
            'text/plain': { schema: resolver(v.array(SubscriptionInfoSchema)) },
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
    validator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(SubscriptionFeatureSchema)) },
            'text/json': { schema: resolver(v.array(SubscriptionFeatureSchema)) },
            'text/plain': { schema: resolver(v.array(SubscriptionFeatureSchema)) },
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
    validator('param', v.object({ subscriptionId: v.string() })),
    validator('json', PrepaidSettingsInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(PrepaidTransactionInfoSchema)) },
            'text/json': { schema: resolver(v.array(PrepaidTransactionInfoSchema)) },
            'text/plain': { schema: resolver(v.array(PrepaidTransactionInfoSchema)) },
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
    validator('param', v.object({ subscriptionId: v.string() })),
    validator('json', SubscriptionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(TeamInfoSchema)) },
            'text/json': { schema: resolver(v.array(TeamInfoSchema)) },
            'text/plain': { schema: resolver(v.array(TeamInfoSchema)) },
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
    validator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
