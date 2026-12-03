import { Elysia, t } from 'elysia'
import {
  WebhooksSchema,
  WebhooksActiveSchema,
  WebhooksCallbackURLSchema,
  WebhooksDescriptionSchema,
  WebhooksIdModelSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Webhooks: WebhooksSchema,
    WebhooksActive: WebhooksActiveSchema,
    WebhooksCallbackURL: WebhooksCallbackURLSchema,
    WebhooksDescription: WebhooksDescriptionSchema,
    WebhooksIdModel: WebhooksIdModelSchema,
  })
  .post('/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.addWebhooksQuery,
    body: 'Webhooks',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'addWebhooks()',
      operationId: 'addWebhooks',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.updateWebhooksQuery,
    body: 'Webhooks',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'updateWebhooks()',
      operationId: 'updateWebhooks',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/webhooks/:idWebhook', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksByIdWebhookParams,
    query: WebhooksModel.getWebhooksByIdWebhookQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'getWebhooksByIdWebhook()',
      operationId: 'getWebhooksByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/webhooks/:idWebhook', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhooksByIdWebhookParams,
    query: WebhooksModel.updateWebhooksByIdWebhookQuery,
    body: 'Webhooks',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'updateWebhooksByIdWebhook()',
      operationId: 'updateWebhooksByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/webhooks/:idWebhook', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksByIdWebhookParams,
    query: WebhooksModel.deleteWebhooksByIdWebhookQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'deleteWebhooksByIdWebhook()',
      operationId: 'deleteWebhooksByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/webhooks/:idWebhook/active', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhooksActiveByIdWebhookParams,
    query: WebhooksModel.updateWebhooksActiveByIdWebhookQuery,
    body: 'WebhooksActive',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'updateWebhooksActiveByIdWebhook()',
      operationId: 'updateWebhooksActiveByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/webhooks/:idWebhook/callbackURL', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhooksCallbackURLByIdWebhookParams,
    query: WebhooksModel.updateWebhooksCallbackURLByIdWebhookQuery,
    body: 'WebhooksCallbackURL',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'updateWebhooksCallbackURLByIdWebhook()',
      operationId: 'updateWebhooksCallbackURLByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/webhooks/:idWebhook/description', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhooksDescriptionByIdWebhookParams,
    query: WebhooksModel.updateWebhooksDescriptionByIdWebhookQuery,
    body: 'WebhooksDescription',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'updateWebhooksDescriptionByIdWebhook()',
      operationId: 'updateWebhooksDescriptionByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/webhooks/:idWebhook/idModel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhooksIdModelByIdWebhookParams,
    query: WebhooksModel.updateWebhooksIdModelByIdWebhookQuery,
    body: 'WebhooksIdModel',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'updateWebhooksIdModelByIdWebhook()',
      operationId: 'updateWebhooksIdModelByIdWebhook',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/webhooks/:idWebhook/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksByIdWebhookByFieldParams,
    query: WebhooksModel.getWebhooksByIdWebhookByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['webhook'],
      summary: 'getWebhooksByIdWebhookByField()',
      operationId: 'getWebhooksByIdWebhookByField',
    },
  })
