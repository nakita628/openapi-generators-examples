import { Elysia } from 'elysia'
import { WebhookUpdateJsonModel } from './model'

export const webhookUpdateJson = new Elysia().put('/webhook.update.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: WebhookUpdateJsonModel.WebhookUpdateQuery,
  response: { 200: WebhookUpdateJsonModel.WebhookUpdateResponse200 },
  detail: {
    tags: ['webhook'],
    description: 'Update Webhooks parameters.',
    operationId: 'WebhookUpdate',
    security: [{ api_key: [], store_key: [] }],
  },
})
