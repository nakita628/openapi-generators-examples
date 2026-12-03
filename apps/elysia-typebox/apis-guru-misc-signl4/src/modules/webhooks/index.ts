import { Elysia, t } from 'elysia'
import {
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  WebhookBaseInfoSchema,
  WebhookInfoSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    WebhookBaseInfo: WebhookBaseInfoSchema,
    WebhookInfo: WebhookInfoSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.getWebhooksQuery,
    response: {
      200: WebhooksModel.getWebhooksResponse200,
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get Webhooks',
      description: 'Returns a collection of defined outbound webhooks in the system.',
      operationId: 'getWebhooks',
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookBaseInfo',
    response: {
      201: WebhooksModel.postWebhooksResponse201,
      400: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description:
        'Creates a new outbound webhook that will be notified when certain events occur.',
      operationId: 'postWebhooks',
    },
  })
  .get('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.GetWebhookByIdParams,
    response: {
      200: WebhooksModel.GetWebhookByIdResponse200,
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get Webhook by Id',
      description: 'Returns information of the webhook specified by the passed id.',
      operationId: 'GetWebhookById',
    },
  })
  .put('/webhooks/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.putWebhooksByWebhookIdParams,
    body: 'WebhookBaseInfo',
    response: {
      200: 'WebhookInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update Webhook by Id',
      description: 'Updates the specified webhook.',
      operationId: 'putWebhooksByWebhookId',
    },
  })
  .delete('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksByWebhookIdParams,
    response: {
      200: t.Void(),
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete Webhook by Id',
      description: 'Deletes the specified webhook so that it will no longer be notified.',
      operationId: 'deleteWebhooksByWebhookId',
    },
  })
  .post('/webhooks/:webhookId/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhooksByWebhookIdDisableParams,
    response: {
      200: 'WebhookInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Ability to enable a webHook.',
      operationId: 'postWebhooksByWebhookIdDisable',
    },
  })
  .post('/webhooks/:webhookId/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhooksByWebhookIdEnableParams,
    response: {
      200: 'WebhookInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Ability to disable a webHook.',
      operationId: 'postWebhooksByWebhookIdEnable',
    },
  })
