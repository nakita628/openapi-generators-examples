import { Elysia } from 'elysia'
import { WebhookDeleteJsonModel } from './model'

export const webhookDeleteJson = new Elysia().delete('/webhook.delete.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: WebhookDeleteJsonModel.WebhookDeleteQuery,
  response: { 200: WebhookDeleteJsonModel.WebhookDeleteResponse200 },
  detail: {
    tags: ['webhook'],
    description: 'Delete registered webhook on the store.',
    operationId: 'WebhookDelete',
    security: [{ api_key: [], store_key: [] }],
  },
})
