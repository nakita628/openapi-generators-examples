import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  UserBaseSchema,
  UserMiniSchema,
  WebhookSchema,
  WebhookMiniSchema,
  WebhooksSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    Webhook: WebhookSchema,
    WebhookMini: WebhookMiniSchema,
    Webhooks: WebhooksSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.get_webhooksQuery,
    response: { 200: 'Webhooks', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'List all webhooks',
      description:
        'Returns all defined webhooks for the requesting application.\n\nThis API only returns webhooks that are applied to files or folders that are\nowned by the authenticated user. This means that an admin can not see webhooks\ncreated by a service account unless the admin has access to those folders, and\nvice versa.',
      operationId: 'get_webhooks',
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.post_webhooksBody,
    response: {
      201: 'Webhook',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create webhook',
      description: 'Creates a webhook.',
      operationId: 'post_webhooks',
    },
  })
  .get('/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.get_webhooks_idParams,
    response: { 200: 'Webhook', 403: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get webhook',
      description: 'Retrieves a specific webhook.',
      operationId: 'get_webhooks_id',
    },
  })
  .put('/webhooks/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.put_webhooks_idParams,
    body: WebhooksModel.put_webhooks_idBody,
    response: {
      200: 'Webhook',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update webhook',
      description: 'Updates a webhook.',
      operationId: 'put_webhooks_id',
    },
  })
  .delete('/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.delete_webhooks_idParams,
    response: { 204: t.Void(), 403: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Remove webhook',
      description: 'Deletes a webhook.',
      operationId: 'delete_webhooks_id',
    },
  })
