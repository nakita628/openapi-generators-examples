import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateAnEventSubscriptionParametersSchema,
  ErrorSchema,
  EventSubscriptionSchema,
  EventSubscriptionListSchema,
  UpdateAnEventSubscriptionParametersSchema,
} from '../components'

export const eventSubscriptionsHandler = new Hono()
  .get(
    '/event_subscriptions',
    describeRoute({
      operationId: 'list_event_subscriptions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSubscriptionListSchema) } },
          description: 'Event Subscription List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Event Subscriptions',
    }),
    validator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_subscriptions',
    describeRoute({
      operationId: 'create_an_event_subscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSubscriptionSchema) } },
          description: 'Event Subscription',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an Event Subscription',
    }),
    validator('json', CreateAnEventSubscriptionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_subscriptions/:event_subscription_id',
    describeRoute({
      operationId: 'retrieve_an_event_subscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSubscriptionSchema) } },
          description: 'Event Subscription',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Event Subscription',
    }),
    validator(
      'param',
      type({
        event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event_subscriptions/:event_subscription_id',
    describeRoute({
      operationId: 'update_an_event_subscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSubscriptionSchema) } },
          description: 'Event Subscription',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Update an Event Subscription',
    }),
    validator(
      'param',
      type({
        event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
      }),
    ),
    validator('json', UpdateAnEventSubscriptionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
