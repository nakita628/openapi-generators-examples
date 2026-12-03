import { Elysia, t } from 'elysia'
import { ErrorSchema, WebPushSubscriptionSchema } from '../../components/schemas'
import { PushModel } from './model'

export const push = new Elysia()
  .model({ Error: ErrorSchema, WebPushSubscription: WebPushSubscriptionSchema })
  .post('/push/subscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebPushSubscription',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Web Push'],
      summary: 'Push Subscribe',
      description:
        'Create a new Web Push subscription.\n\nIf an existing subscription exists on this session, it will be removed.',
      operationId: 'subscribe_subscribe',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/push/unsubscribe', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Web Push'],
      summary: 'Unsubscribe',
      description: 'Remove the Web Push subscription associated with the current session.',
      operationId: 'unsubscribe_unsubscribe',
      security: [{ 'Session Token': [] }],
    },
  })
