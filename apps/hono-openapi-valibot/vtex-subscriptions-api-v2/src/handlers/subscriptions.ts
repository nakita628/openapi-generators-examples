import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InsertAddressesforSubscriptionRequestSchema,
  UpdateSubscriptionsbySubscriptionIdRequestSchema,
} from '../components'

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
      v.object({ customerId: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', UpdateSubscriptionsbySubscriptionIdRequestSchema),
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
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(v.array(InsertAddressesforSubscriptionRequestSchema), v.description('')),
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
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
