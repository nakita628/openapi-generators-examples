import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SubscriptionInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SubscriptionInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get infos of a specific subscription.',
      tags: ['Subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChannelPriceInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ChannelPriceInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ChannelPriceInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: "Returns the subscription's channel price information.",
      tags: ['Subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionFeatureSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionFeatureSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionFeatureSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Returns the features of a specified subscription.',
      tags: ['Subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrepaidBalanceInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PrepaidBalanceInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PrepaidBalanceInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's current prepaid balance.",
      tags: ['Prepaid'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrepaidSettingsInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PrepaidSettingsInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PrepaidSettingsInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's current prepaid settings.",
      tags: ['Prepaid'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrepaidSettingsInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PrepaidSettingsInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PrepaidSettingsInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: "Update a subscription's current prepaid settings.",
      tags: ['Prepaid'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator('json', toStandardSchemaV1(PrepaidSettingsInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PrepaidTransactionInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PrepaidTransactionInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(PrepaidTransactionInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get a subscription's prepaid transactions.",
      tags: ['Prepaid'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SubscriptionInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SubscriptionInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Updates a subscriptions profile.',
      tags: ['Subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator('json', toStandardSchemaV1(SubscriptionProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamInfoSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(TeamInfoSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(TeamInfoSchema))) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get infos for all teams of the subscription.',
      tags: ['Teams'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserLicenseInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(UserLicenseInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(UserLicenseInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: "Gets a subscription's user licenses.",
      tags: ['Subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
