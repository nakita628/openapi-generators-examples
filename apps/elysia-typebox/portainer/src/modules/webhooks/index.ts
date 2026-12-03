import { Elysia, t } from 'elysia'
import {
  PortainerWebhookSchema,
  PortainerWebhookTypeSchema,
  WebhooksWebhookCreatePayloadSchema,
  WebhooksWebhookUpdatePayloadSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    PortainerWebhook: PortainerWebhookSchema,
    PortainerWebhookType: PortainerWebhookTypeSchema,
    WebhooksWebhookCreatePayload: WebhooksWebhookCreatePayloadSchema,
    WebhooksWebhookUpdatePayload: WebhooksWebhookUpdatePayloadSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.getWebhooksQuery,
    response: { 200: WebhooksModel.getWebhooksResponse200, 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'List webhooks',
      description: '**Access policy**: authenticated',
      operationId: 'getWebhooks',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhooksWebhookCreatePayload',
    response: { 200: 'PortainerWebhook', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Create a webhook',
      description: '**Access policy**: authenticated',
      operationId: 'postWebhooks',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.putWebhooksByIdParams,
    body: 'WebhooksWebhookUpdatePayload',
    response: { 200: 'PortainerWebhook', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Update a webhook',
      description: '**Access policy**: authenticated',
      operationId: 'putWebhooksById',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhooksByIdParams,
    response: { 202: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Execute a webhook',
      description:
        'Acts on a passed in token UUID to restart the docker service\n**Access policy**: public',
      operationId: 'postWebhooksById',
    },
  })
  .delete('/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksByIdParams,
    response: { 202: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Delete a webhook',
      description: '**Access policy**: authenticated',
      operationId: 'deleteWebhooksById',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
