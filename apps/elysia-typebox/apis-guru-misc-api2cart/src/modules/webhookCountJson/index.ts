import { Elysia } from 'elysia'
import { WebhookCountJsonModel } from './model'

export const webhookCountJson = new Elysia().get('/webhook.count.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: WebhookCountJsonModel.WebhookCountQuery,
  response: { 200: WebhookCountJsonModel.WebhookCountResponse200 },
  detail: {
    tags: ['webhook'],
    description: 'Count registered webhooks on the store.',
    operationId: 'WebhookCount',
    security: [{ api_key: [], store_key: [] }],
  },
})
