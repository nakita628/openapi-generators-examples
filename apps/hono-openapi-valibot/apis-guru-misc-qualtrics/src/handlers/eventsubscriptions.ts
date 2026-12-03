import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EventSubscriptionsResponseSchema, SubscribeToEventBodySchema } from '../components'

export const eventsubscriptionsHandler = new Hono()
  .post(
    '/eventsubscriptions/',
    describeRoute({
      description: 'Subscribe to response event',
      operationId: 'WhenAResponseIsReceived',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSubscriptionsResponseSchema) } },
          description: 'OK - web hook registered',
          headers: {},
        },
      },
      summary: 'Triggers when a response is submitted to a qualtrics survey',
    }),
    validator('json', SubscribeToEventBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eventsubscriptions/',
    describeRoute({
      description: 'Remove event subscription',
      operationId: 'WebhookDelete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSubscriptionsResponseSchema) } },
          description: '',
          headers: {},
        },
      },
      summary: 'Remove subscription to response event',
    }),
    validator('json', SubscribeToEventBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventsubscriptions/:SubscriptionId',
    describeRoute({
      description: 'Get event subscriptions',
      operationId: 'GetEventSubscriptions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSubscriptionsResponseSchema) } },
          description: 'Event subscriptions',
          headers: {},
        },
      },
      summary: 'Get event subscriptions',
    }),
    validator('param', v.object({ SubscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
