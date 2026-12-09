import { Elysia, t } from 'elysia'
import { WebhooksModel } from './model'

export const webhooks = new Elysia().post('/webhooks/webhook', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Webhooks'],
    summary: 'Event Webhook',
    description:
      "Webhooks allow you to be notified of events as they happen on your Fire accounts. The below sample response shows how a webhook from Fire will arrive at your server. See our 'Webhooks' guide for more detailed information.",
    operationId: 'postWebhooksWebhook',
  },
})
