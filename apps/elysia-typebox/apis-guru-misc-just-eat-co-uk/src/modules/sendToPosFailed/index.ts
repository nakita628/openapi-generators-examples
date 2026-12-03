import { Elysia, t } from 'elysia'
import { SendToPosFailedSchema } from '../../components/schemas'
import { SendToPosFailedModel } from './model'

export const sendToPosFailed = new Elysia()
  .model({ SendToPosFailed: SendToPosFailedSchema })
  .post('/send-to-pos-failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendToPosFailed',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Webhooks', 'publicly-accessible'],
      summary: 'Send to POS failed',
      description:
        'This webhook will be invoked if we experience an error or timeout in sending an order to the underlying POS / kitchen screen. When notified via this webhook, typically you will perform some form of alerting or backup flow (e.g. ask the operator to enter the order manually into the POS). NOTE: This message contains the `OrderId`, but not the full order. It is assumed that you have stored/cached the full order details earlier in the flow - e.g. via the [/order-ready-for-preparation](#/paths/~1order-ready-for-preparation-sync/post) webhook.',
      operationId: 'postSendToPosFailed',
    },
  })
