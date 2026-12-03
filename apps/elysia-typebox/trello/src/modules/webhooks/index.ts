import { Elysia, t } from 'elysia'
import { TrelloIDSchema, WebhookSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ TrelloID: TrelloIDSchema, Webhook: WebhookSchema })
  .post('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.postWebhooksQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: [],
      summary: 'Create a Webhook',
      description: 'Create a new webhook.',
      operationId: 'post-webhooks',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksIdParams,
    response: { 200: 'Webhook' },
    detail: {
      tags: [],
      summary: 'Get a Webhook',
      description:
        "Get a webhook by ID. You must use the token query parameter and pass in the token the webhook was created under, or else you will encounter a 'webhook does not belong to token' error.",
      operationId: 'get-webhooks-id',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.putWebhooksIdParams,
    query: WebhooksModel.putWebhooksIdQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: [],
      summary: 'Update a Webhook',
      description: 'Update a webhook by ID.',
      operationId: 'put-webhooks-id',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Webhook',
      description: 'Delete a webhook by ID.',
      operationId: 'delete-webhooks-id',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/webhooks/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksidfieldParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get a field on a Webhook',
      description: 'Get a field on a Webhook',
      operationId: 'webhooksidfield',
      security: [{ OAuth2: [] }],
    },
  })
