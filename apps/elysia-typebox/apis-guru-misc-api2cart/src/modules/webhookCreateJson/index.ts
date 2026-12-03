import { Elysia } from 'elysia'
import { WebhookCreateJsonModel } from './model'

export const webhookCreateJson = new Elysia().post('/webhook.create.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: WebhookCreateJsonModel.WebhookCreateQuery,
  response: { 200: WebhookCreateJsonModel.WebhookCreateResponse200 },
  detail: {
    tags: ['webhook'],
    description: 'Create webhook on the store and subscribe to it.',
    operationId: 'WebhookCreate',
    security: [{ api_key: [], store_key: [] }],
  },
})
