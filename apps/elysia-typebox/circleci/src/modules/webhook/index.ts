import { Elysia } from 'elysia'
import {
  CreateWebhookRequestSchema,
  CreateWebhookScopeSchema,
  UpdateWebhookRequestSchema,
  WebhookSchema,
  WebhookDeletedSchema,
  WebhookListSchema,
  WebhookScopeSchema,
} from '../../components/schemas'
import { WebhookModel } from './model'

export const webhook = new Elysia()
  .model({
    CreateWebhookRequest: CreateWebhookRequestSchema,
    CreateWebhookScope: CreateWebhookScopeSchema,
    UpdateWebhookRequest: UpdateWebhookRequestSchema,
    Webhook: WebhookSchema,
    WebhookDeleted: WebhookDeletedSchema,
    WebhookList: WebhookListSchema,
    WebhookScope: WebhookScopeSchema,
  })
  .get('/webhook', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhookModel.getWebhooksQuery,
    response: {
      200: 'WebhookList',
      400: WebhookModel.getWebhooksResponse400,
      404: WebhookModel.getWebhooksResponse404,
      500: WebhookModel.getWebhooksResponse500,
    },
    detail: {
      tags: ['Webhook'],
      summary: 'List webhooks',
      description: 'Get a list of outbound webhooks that match the given scope-type and scope-id.',
      operationId: 'getWebhooks',
    },
  })
  .post('/webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWebhookRequest',
    response: {
      201: 'Webhook',
      400: WebhookModel.createWebhookResponse400,
      404: WebhookModel.createWebhookResponse404,
      500: WebhookModel.createWebhookResponse500,
    },
    detail: {
      tags: ['Webhook'],
      summary: 'Create an outbound webhook',
      description: 'Creates an outbound webhook for the given scope.',
      operationId: 'createWebhook',
    },
  })
  .get('/webhook/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhookModel.getWebhookByIdParams,
    response: {
      200: 'Webhook',
      400: WebhookModel.getWebhookByIdResponse400,
      401: WebhookModel.getWebhookByIdResponse401,
      404: WebhookModel.getWebhookByIdResponse404,
      500: WebhookModel.getWebhookByIdResponse500,
    },
    detail: {
      tags: ['Webhook'],
      summary: 'Get a webhook',
      description: 'Get an outbound webhook by id.',
      operationId: 'getWebhookById',
    },
  })
  .put('/webhook/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhookModel.updateWebhookParams,
    body: 'UpdateWebhookRequest',
    response: {
      200: 'Webhook',
      400: WebhookModel.updateWebhookResponse400,
      401: WebhookModel.updateWebhookResponse401,
      404: WebhookModel.updateWebhookResponse404,
      500: WebhookModel.updateWebhookResponse500,
    },
    detail: {
      tags: ['Webhook'],
      summary: 'Update an outbound webhook',
      description: 'Updates an existing outbound webhook by its unique ID.',
      operationId: 'updateWebhook',
    },
  })
  .delete('/webhook/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhookModel.deleteWebhookParams,
    response: {
      200: 'WebhookDeleted',
      400: WebhookModel.deleteWebhookResponse400,
      401: WebhookModel.deleteWebhookResponse401,
      404: WebhookModel.deleteWebhookResponse404,
      500: WebhookModel.deleteWebhookResponse500,
    },
    detail: {
      tags: ['Webhook'],
      summary: 'Delete an outbound webhook',
      description: 'Deletes an existing outbound webhook by its unique ID.',
      operationId: 'deleteWebhook',
    },
  })
