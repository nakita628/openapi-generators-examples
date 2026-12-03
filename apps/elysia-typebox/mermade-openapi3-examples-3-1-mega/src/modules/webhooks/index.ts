import { Elysia } from 'elysia'
import { WebhooksModel } from './model'

export const webhooks = new Elysia().post('/webhooks/myWebhook', ({ body }) => { throw new Error('Not implemented') }, {
  body: WebhooksModel.postWebhooksMyWebhookBody,
  detail: { tags: [], operationId: 'postWebhooksMyWebhook' },
})
