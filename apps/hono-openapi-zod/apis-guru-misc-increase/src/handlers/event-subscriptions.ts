import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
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
      z.object({
        event_subscription_id: z
          .string()
          .meta({ description: 'The identifier of the Event Subscription.' }),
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
      z.object({
        event_subscription_id: z
          .string()
          .meta({ description: 'The identifier of the Event Subscription.' }),
      }),
    ),
    validator('json', UpdateAnEventSubscriptionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
