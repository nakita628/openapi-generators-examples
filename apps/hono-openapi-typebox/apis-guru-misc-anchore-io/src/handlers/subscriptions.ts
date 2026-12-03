import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorResponseSchema,
  SubscriptionListSchema,
  SubscriptionRequestSchema,
  SubscriptionUpdateSchema,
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
      operationId: 'list_subscriptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionListSchema)) },
          },
          description: 'Subscription listing',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'List all subscriptions',
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_key: Type.Optional(Type.String()),
          subscription_type: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    describeRoute({
      description: 'Create a new subscription to watch a tag and get notifications of changes',
      operationId: 'add_subscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionListSchema)) },
          },
          description: 'Subscription add success',
        },
      },
      summary: 'Add a subscription of a specific type',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'get_subscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionListSchema)) },
          },
          description: 'Filtered subscription list by type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Get a specific subscription set',
      tags: ['Subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'update_subscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionListSchema)) },
          },
          description: 'Subscription add success',
        },
      },
      summary: 'Update an existing and specific subscription',
      tags: ['Subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SubscriptionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'delete_subscription',
      responses: {
        '200': { description: 'Delete success' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Delete subscriptions of a specific type',
      tags: ['Subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
