import { Elysia } from 'elysia'
import {
  EventSubscriptionsResponseSchema,
  SubscribeToEventBodySchema,
} from '../../components/schemas'
import { EventsubscriptionsModel } from './model'

export const eventsubscriptions = new Elysia()
  .model({
    EventSubscriptionsResponse: EventSubscriptionsResponseSchema,
    SubscribeToEventBody: SubscribeToEventBodySchema,
  })
  .post('/eventsubscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscribeToEventBody',
    response: { 200: 'EventSubscriptionsResponse' },
    detail: {
      tags: [],
      summary: 'Triggers when a response is submitted to a qualtrics survey',
      description: 'Subscribe to response event',
      operationId: 'WhenAResponseIsReceived',
    },
  })
  .delete('/eventsubscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscribeToEventBody',
    response: { 200: 'EventSubscriptionsResponse' },
    detail: {
      tags: [],
      summary: 'Remove subscription to response event',
      description: 'Remove event subscription',
      operationId: 'WebhookDelete',
    },
  })
  .get('/eventsubscriptions/:SubscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsubscriptionsModel.GetEventSubscriptionsParams,
    response: { 200: 'EventSubscriptionsResponse' },
    detail: {
      tags: [],
      summary: 'Get event subscriptions',
      description: 'Get event subscriptions',
      operationId: 'GetEventSubscriptions',
    },
  })
