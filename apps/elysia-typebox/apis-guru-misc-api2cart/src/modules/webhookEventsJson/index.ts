import { Elysia } from 'elysia'
import { WebhookEventsJsonModel } from './model'

export const webhookEventsJson = new Elysia().get('/webhook.events.json', () => { throw new Error('Not implemented') }, {
  response: { 200: WebhookEventsJsonModel.WebhookEventsResponse200 },
  detail: {
    tags: ['webhook'],
    description: 'List all Webhooks that are available on this store.',
    operationId: 'WebhookEvents',
    security: [{ api_key: [], store_key: [] }],
  },
})
