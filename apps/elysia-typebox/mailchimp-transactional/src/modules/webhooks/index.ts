import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  ServerErrorSchema,
  WebhookSchema,
  WebhookNotFoundErrorSchema,
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksListResponseSchema,
  WebhooksUpdateRequestSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    ServerError: ServerErrorSchema,
    Webhook: WebhookSchema,
    WebhookNotFoundError: WebhookNotFoundErrorSchema,
    WebhooksAddRequest: WebhooksAddRequestSchema,
    WebhooksDeleteRequest: WebhooksDeleteRequestSchema,
    WebhooksInfoRequest: WebhooksInfoRequestSchema,
    WebhooksListRequest: WebhooksListRequestSchema,
    WebhooksListResponse: WebhooksListResponseSchema,
    WebhooksUpdateRequest: WebhooksUpdateRequestSchema,
  })
  .post('/webhooks/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhooksListRequest',
    response: { 200: 'WebhooksListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get the list of all webhooks',
      description: 'Get the list of all webhooks defined for this account',
      operationId: 'webhooks/list',
    },
  })
  .post('/webhooks/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhooksAddRequest',
    response: { 200: 'Webhook', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Add a new webhook',
      description: 'Create a new webhook to receive event notifications',
      operationId: 'webhooks/add',
    },
  })
  .post('/webhooks/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhooksInfoRequest',
    response: {
      200: 'Webhook',
      401: 'InvalidKeyError',
      404: 'WebhookNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get webhook information',
      description: 'Get the data about an existing webhook',
      operationId: 'webhooks/info',
    },
  })
  .post('/webhooks/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhooksUpdateRequest',
    response: {
      200: 'Webhook',
      401: 'InvalidKeyError',
      404: 'WebhookNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update an existing webhook',
      description: 'Update the configuration of an existing webhook',
      operationId: 'webhooks/update',
    },
  })
  .post('/webhooks/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhooksDeleteRequest',
    response: {
      200: 'Webhook',
      401: 'InvalidKeyError',
      404: 'WebhookNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete an existing webhook',
      description: 'Remove a webhook from the account',
      operationId: 'webhooks/delete',
    },
  })
