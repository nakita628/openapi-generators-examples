import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionInfoSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionInfoSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionInfoSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get infos of a specific subscription.',
      tags: ['Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelPriceInfoSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelPriceInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ChannelPriceInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: "Returns the subscription's channel price information.",
      tags: ['Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionFeatureSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionFeatureSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionFeatureSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Returns the features of a specified subscription.',
      tags: ['Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrepaidBalanceInfoSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(PrepaidBalanceInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(PrepaidBalanceInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's current prepaid balance.",
      tags: ['Prepaid'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema)) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's current prepaid settings.",
      tags: ['Prepaid'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema)) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: "Update a subscription's current prepaid settings.",
      tags: ['Prepaid'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PrepaidTransactionInfoSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PrepaidTransactionInfoSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PrepaidTransactionInfoSchema)),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's prepaid transactions.",
      tags: ['Prepaid'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionInfoSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Updates a subscriptions profile.',
      tags: ['Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SubscriptionProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamInfoSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamInfoSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get infos for all teams of the subscription.',
      tags: ['Teams'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserLicenseInfoSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(UserLicenseInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(UserLicenseInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: "Gets a subscription's user licenses.",
      tags: ['Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
