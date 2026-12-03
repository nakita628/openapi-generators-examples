import { Elysia, t } from 'elysia'
import {
  CursorSchema,
  ErrorSchema,
  WebhookEventWithCursorSchema,
  WebhookWithCursorSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Cursor: CursorSchema,
    Error: ErrorSchema,
    WebhookEventWithCursor: WebhookEventWithCursorSchema,
    WebhookWithCursor: WebhookWithCursorSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.listWebhooksQuery,
    response: {
      200: WebhooksModel.listWebhooksResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description: 'List webhooks',
      operationId: 'list-webhooks',
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.createWebhookBody,
    response: {
      201: WebhooksModel.createWebhookResponse201,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description: 'Create a new webhook.\n',
      operationId: 'create-webhook',
    },
  })
  .get('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.retrieveWebhookParams,
    response: {
      200: WebhooksModel.retrieveWebhookResponse200,
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve a webhook',
      description: 'Retrieve the webhook with the provided ID',
      operationId: 'retrieve-webhook',
    },
  })
  .delete('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhookParams,
    response: {
      204: t.Void(),
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description: 'Delete the webhook with the provided ID.\n',
      operationId: 'delete-webhook',
    },
  })
  .patch('/webhooks/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhookParams,
    body: WebhooksModel.updateWebhookBody,
    response: {
      200: WebhooksModel.updateWebhookResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description: 'Update the webhook with the provided ID.\n',
      operationId: 'update-webhook',
    },
  })
  .get('/webhooks/:webhookId/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.listWebhookEventsQuery,
    response: {
      200: WebhooksModel.listWebhookEventsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhook events',
      description:
        'Retrieve a list of events that have been sent to this webhook, with optional filtering by timestamp.\n',
      operationId: 'list-webhook-events',
    },
  })
