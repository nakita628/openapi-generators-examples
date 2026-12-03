import { Elysia, t } from 'elysia'
import {
  PatchedWebhookSchema,
  VersionEnumSchema,
  WebhookSchema,
  WebhookStateEnumSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    PatchedWebhook: PatchedWebhookSchema,
    VersionEnum: VersionEnumSchema,
    Webhook: WebhookSchema,
    WebhookStateEnum: WebhookStateEnumSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.webhooks_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['webhooks'], operationId: 'webhooks_list', security: [{ tokenAuth: [] }] },
  })
  .post('/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.webhooks_createQuery,
    body: 'Webhook',
    response: { 201: t.Void() },
    detail: { tags: ['webhooks'], operationId: 'webhooks_create', security: [{ tokenAuth: [] }] },
  })
  .get('/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooks_retrieveParams,
    query: WebhooksModel.webhooks_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['webhooks'], operationId: 'webhooks_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/webhooks/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooks_updateParams,
    query: WebhooksModel.webhooks_updateQuery,
    body: 'Webhook',
    response: { 200: t.Void() },
    detail: { tags: ['webhooks'], operationId: 'webhooks_update', security: [{ tokenAuth: [] }] },
  })
  .delete('/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooks_destroyParams,
    query: WebhooksModel.webhooks_destroyQuery,
    response: { 204: t.Void() },
    detail: { tags: ['webhooks'], operationId: 'webhooks_destroy', security: [{ tokenAuth: [] }] },
  })
  .patch('/webhooks/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooks_partial_updateParams,
    query: WebhooksModel.webhooks_partial_updateQuery,
    body: 'PatchedWebhook',
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      operationId: 'webhooks_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/webhooks/:id/active', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooks_active_createParams,
    query: WebhooksModel.webhooks_active_createQuery,
    body: 'Webhook',
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      operationId: 'webhooks_active_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/webhooks/:id/inactive', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooks_inactive_createParams,
    query: WebhooksModel.webhooks_inactive_createQuery,
    body: 'Webhook',
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      operationId: 'webhooks_inactive_create',
      security: [{ tokenAuth: [] }],
    },
  })
