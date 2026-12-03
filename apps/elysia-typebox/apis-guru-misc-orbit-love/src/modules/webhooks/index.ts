import { Elysia, t } from 'elysia'
import { WebhookSubscriptionSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ WebhookSubscription: WebhookSubscriptionSchema })
  .get('/:workspace_slug/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getByWorkspace_slugWebhooksParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhooks in a workspace',
      operationId: 'getByWorkspace_slugWebhooks',
      security: [{ bearer: [] }],
    },
  })
  .post('/:workspace_slug/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postByWorkspace_slugWebhooksParams,
    body: 'WebhookSubscription',
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      operationId: 'postByWorkspace_slugWebhooks',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getByWorkspace_slugWebhooksByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      operationId: 'getByWorkspace_slugWebhooksById',
      security: [{ bearer: [] }],
    },
  })
  .put('/:workspace_slug/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.putByWorkspace_slugWebhooksByIdParams,
    body: 'WebhookSubscription',
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      operationId: 'putByWorkspace_slugWebhooksById',
      security: [{ bearer: [] }],
    },
  })
  .delete('/:workspace_slug/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteByWorkspace_slugWebhooksByIdParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      operationId: 'deleteByWorkspace_slugWebhooksById',
      security: [{ bearer: [] }],
    },
  })
