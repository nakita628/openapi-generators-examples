import { Elysia, t } from 'elysia'
import { SubscriptionModel } from './model'

export const subscription = new Elysia()
  .get('/subscription', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Subscription'],
      summary: 'Returns all subscriptions',
      description:
        'Returns all subscriptions. Subscriptions are automatically removed if they do not work (ie. if 404 status is returned). To improve notification reliability one can use this method to check if subscription is still active and re-subscribe if necessary.',
      operationId: 'getAll_4',
    },
  })
  .post('/subscription', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Subscription'],
      summary: 'Subscribe to event',
      description: 'Subscribe to event. Returns subscription Id.',
      operationId: 'subscribe',
    },
  })
  .get('/subscription/supports', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Subscription'],
      summary: 'This method can be used to determine if hooks are supported.',
      description: 'This method can be used to determine if hooks are supported.',
      operationId: 'areHooksSupported',
    },
  })
  .delete('/subscription/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionModel.unsubscribeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscription'],
      summary: 'Unsubscribe from event',
      description: 'Unsubscribe from job status changed event',
      operationId: 'unsubscribe',
    },
  })
