import { Elysia } from 'elysia'
import { WebhookSchema } from '../../components/schemas'
import { WebhookListJsonModel } from './model'

export const webhookListJson = new Elysia()
  .model({ Webhook: WebhookSchema })
  .get('/webhook.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhookListJsonModel.WebhookListQuery,
    response: { 200: WebhookListJsonModel.WebhookListResponse200 },
    detail: {
      tags: ['webhook'],
      description: 'List registered webhook on the store.',
      operationId: 'WebhookList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
