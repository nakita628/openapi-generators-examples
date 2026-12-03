import { Elysia, t } from 'elysia'
import { EventSchema } from '../../components/schemas'
import { BusModel } from './model'

export const bus = new Elysia()
  .model({ Event: EventSchema })
  .post('/bus/v1/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: BusModel.PostEventBody,
    response: { 201: t.Void(), 204: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Publish a new event',
      operationId: 'PostEvent',
      security: [{}, { JWT: [] }],
    },
  })
  .put('/bus/v1/subscriptions/:subscriptionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BusModel.PutSubscriptionParams,
    body: BusModel.PutSubscriptionBody,
    response: { 201: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Ensures that the subscription exists with the provided configuration',
      operationId: 'PutSubscription',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/bus/v1/subscriptions/:subscriptionId/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: BusModel.GetSubscriptionEventsParams,
    response: { 200: BusModel.GetSubscriptionEventsResponse200, 202: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Get new events for the provided subscription',
      operationId: 'GetSubscriptionEvents',
      security: [{}, { JWT: [] }],
    },
  })
