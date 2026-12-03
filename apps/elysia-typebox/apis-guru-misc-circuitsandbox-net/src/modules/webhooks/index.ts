import { Elysia, t } from 'elysia'
import { IncomingWebhookSchema, WebHookSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ IncomingWebhook: IncomingWebhookSchema, WebHook: WebHookSchema })
  .get('/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Outgoing Webhooks'],
      summary: 'Gets a list of webHooks',
      description:
        'Gets the list of webHooks registered for this user or API.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'getWebHook',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.addWebHookBody,
    response: {
      201: 'WebHook',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Outgoing Webhooks'],
      summary: 'Registers a WebHook',
      description:
        'Registers the webHook with the given filter and callback URL.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'addWebHook',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
    },
  })
  .delete('/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Outgoing Webhooks'],
      summary: 'Removes all webHooks',
      description:
        'Unregisters all webHooks of the authenticated user\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'removeWebHooks',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
    },
  })
  .post('/webhooks/incoming/create/:conversationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.createIncomingWebhookParams,
    query: WebhooksModel.createIncomingWebhookQuery,
    response: {
      200: 'IncomingWebhook',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Incoming Webhooks'],
      summary: 'Create a new webhook for existing conversation.',
      description:
        'Create a new webhook. Conversation must exist and creater has to be participant.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'createIncomingWebhook',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .get('/webhooks/incoming/user/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getIncomingWebhookByUserParams,
    query: WebhooksModel.getIncomingWebhookByUserQuery,
    response: {
      200: WebhooksModel.getIncomingWebhookByUserResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Incoming Webhooks'],
      summary: 'Get all webhooks of a special user.',
      description:
        'Get all webhooks of a special user.\nOauthScopes: READ_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'getIncomingWebhookByUser',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .post('/webhooks/incoming/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhookAsSlackMessageParams,
    body: WebhooksModel.postWebhookAsSlackMessageBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Incoming Webhooks'],
      summary: 'Post text item for conversation via webhook.',
      description: 'Post text items to conversations via slack apps.',
      operationId: 'postWebhookAsSlackMessage',
    },
  })
  .delete('/webhooks/incoming/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteIncomingWebhookParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Incoming Webhooks'],
      summary: 'Delete an existing webhook',
      description:
        'Delete a new webhook. Webhook must exist\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'deleteIncomingWebhook',
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
    },
  })
  .post('/webhooks/presence', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.addPresenceWebHookBody,
    response: {
      201: 'WebHook',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Outgoing Webhooks'],
      summary: 'Registers Presence WebHook registration',
      description:
        'Registers a webHook that has a presence filter with the given URL and userIds. There is a maximum number of userIds allowed\nOauthScopes: READ_USER',
      operationId: 'addPresenceWebHook',
      security: [{ oauth: ['ALL', 'READ_USER'] }],
    },
  })
  .put('/webhooks/presence/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updatePresenceWebHookParams,
    body: WebhooksModel.updatePresenceWebHookBody,
    response: {
      200: 'WebHook',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Outgoing Webhooks'],
      summary: 'Updates a Presence WebHook registration',
      description:
        'Updates a registration of a webHook that has a presence filter. The update can be performed either on the URL and/or the userIds. The new userIds, if any, will override any existing userIds.\nOauthScopes: READ_USER',
      operationId: 'updatePresenceWebHook',
      security: [{ oauth: ['ALL', 'READ_USER'] }],
    },
  })
  .get('/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebHookByIdParams,
    response: {
      200: 'WebHook',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Outgoing Webhooks'],
      summary: 'Gets a webHook',
      description:
        'Gets the registered webHook with the given ID.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'getWebHookById',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
    },
  })
  .put('/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebHookParams,
    body: WebhooksModel.updateWebHookBody,
    response: {
      200: 'WebHook',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Outgoing Webhooks'],
      summary: 'Updates a WebHook registration',
      description:
        'Updates a webHook registration with the given filter and callback URL.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'updateWebHook',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
    },
  })
  .delete('/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.removeWebHookParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Outgoing Webhooks'],
      summary: 'Removes a registered webHook',
      description:
        'Unregisters the webHook with the given ID.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'removeWebHook',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
    },
  })
