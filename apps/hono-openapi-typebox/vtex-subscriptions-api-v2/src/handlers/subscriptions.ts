import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InsertAddressesforSubscriptionRequestSchema,
  UpdateSubscriptionsbySubscriptionIdRequestSchema,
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
      deprecated: false,
      description:
        "Retrieves details of a given customer's subscriptions, searching by that customer's `customerId`.",
      operationId: 'Getsubscriptionstocustomer',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "Retrieve customer's subscriptions",
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ customerId: Type.String({ examples: ['user@vtex.com.br'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/list',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a list of Subscriptions linked to your store.',
      operationId: 'GetSubscriptionList',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Subscription List',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    describeRoute({
      deprecated: false,
      description: "Lists Subscription's details, searching by `subscriptionId`.",
      operationId: 'GetsubscriptionbyId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve subscription by ID',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ subscriptionId: Type.String({ examples: ['1'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId',
    describeRoute({
      deprecated: false,
      description:
        'Update, add or alter information of a given Subscription, filtering by `subscriptionId`.',
      operationId: 'UpdateSubscriptionsbySubscriptionId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Update Subscriptions by SubscriptionId',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ subscriptionId: Type.String({ examples: ['1'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateSubscriptionsbySubscriptionIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/addresses',
    describeRoute({
      deprecated: false,
      description: "Inserts address's information to complement the Subscription details.",
      operationId: 'InsertAddressesforSubscription',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Insert Addresses for Subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ subscriptionId: Type.String({ examples: ['1'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(InsertAddressesforSubscriptionRequestSchema, { description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId/cancel',
    describeRoute({
      deprecated: false,
      description:
        'Cancels all Subscriptions of a subscription group. This operation does not have a rollback. Once cancelled, it cannot be re-activated',
      operationId: 'CancelSubscriptionsbySubscriptionId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Cancel Subscriptions by SubscriptionId',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ subscriptionId: Type.String({ examples: ['1'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/frequency-options',
    describeRoute({
      deprecated: false,
      description: 'Lists frequency options for the Subscription, filtering by `subscriptionId`.',
      operationId: 'GetfrequencyoptionsbysubscriptionId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get frequency options by subscriptionId',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ subscriptionId: Type.String({ examples: ['1'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
