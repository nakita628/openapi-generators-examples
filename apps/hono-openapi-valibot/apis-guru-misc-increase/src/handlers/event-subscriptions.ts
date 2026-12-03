import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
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
      v.object({
        event_subscription_id: v.pipe(
          v.string(),
          v.description('The identifier of the Event Subscription.'),
        ),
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
      v.object({
        event_subscription_id: v.pipe(
          v.string(),
          v.description('The identifier of the Event Subscription.'),
        ),
      }),
    ),
    validator('json', UpdateAnEventSubscriptionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
