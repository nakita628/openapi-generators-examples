import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiErrorResponseSchema,
  SubscriptionListSchema,
  SubscriptionRequestSchema,
  SubscriptionUpdateSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      operationId: 'list_subscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)),
            },
          },
          description: 'Subscription listing',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'List all subscriptions',
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_key: Schema.optionalKey(Schema.String),
          subscription_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)),
            },
          },
          description: 'Subscription add success',
        },
      },
      summary: 'Add a subscription of a specific type',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'get_subscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)),
            },
          },
          description: 'Filtered subscription list by type',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Get a specific subscription set',
      tags: ['Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)),
            },
          },
          description: 'Subscription add success',
        },
      },
      summary: 'Update an existing and specific subscription',
      tags: ['Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUpdateSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Delete subscriptions of a specific type',
      tags: ['Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
