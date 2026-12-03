import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(SubscriptionListSchema) } },
          description: 'Subscription listing',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'List all subscriptions',
      tags: ['Subscriptions'],
    }),
    validator('query', type({ 'subscription_key?': 'string', 'subscription_type?': 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    describeRoute({
      description: 'Create a new subscription to watch a tag and get notifications of changes',
      operationId: 'add_subscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionListSchema) } },
          description: 'Subscription add success',
        },
      },
      summary: 'Add a subscription of a specific type',
      tags: ['Subscriptions'],
    }),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    validator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'get_subscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionListSchema) } },
          description: 'Filtered subscription list by type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Get a specific subscription set',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'update_subscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionListSchema) } },
          description: 'Subscription add success',
        },
      },
      summary: 'Update an existing and specific subscription',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    validator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'delete_subscription',
      responses: {
        '200': { description: 'Delete success' },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Delete subscriptions of a specific type',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
