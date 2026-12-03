import { Elysia, t } from 'elysia'
import {
  ChangedBySchema,
  WebhookSchema,
  ChangedSchema,
  IdSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  UserEmailSchema,
  UserIdSchema,
  UserNameSchema,
  WebhookApiVersionSchema,
  WebhookCheckCertSchema,
  WebhookURLSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    ChangedBy: ChangedBySchema,
    Webhook: WebhookSchema,
    Changed: ChangedSchema,
    Id: IdSchema,
    Name: NameSchema,
    PaginationCount: PaginationCountSchema,
    PaginationLength: PaginationLengthSchema,
    PaginationPage: PaginationPageSchema,
    PaginationPageTotal: PaginationPageTotalSchema,
    UserEmail: UserEmailSchema,
    UserId: UserIdSchema,
    UserName: UserNameSchema,
    WebhookApiVersion: WebhookApiVersionSchema,
    WebhookCheckCert: WebhookCheckCertSchema,
    WebhookURL: WebhookURLSchema,
  })
  .get('/webhooks', () => { throw new Error('Not implemented') }, {
    response: {
      200: WebhooksModel.getWebhooksResponse200,
      401: WebhooksModel.getWebhooksResponse401,
      403: WebhooksModel.getWebhooksResponse403,
    },
    detail: { tags: ['Events'], summary: 'List account webhooks', operationId: 'getWebhooks' },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Webhook',
    response: {
      201: 'Webhook',
      400: WebhooksModel.postWebhooksResponse400,
      401: WebhooksModel.postWebhooksResponse401,
      403: WebhooksModel.postWebhooksResponse403,
      404: WebhooksModel.postWebhooksResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Create new account webhook',
      operationId: 'postWebhooks',
    },
  })
  .get('/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksByIdParams,
    response: {
      200: 'Webhook',
      401: WebhooksModel.getWebhooksByIdResponse401,
      403: WebhooksModel.getWebhooksByIdResponse403,
    },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve account webhook',
      operationId: 'getWebhooksById',
    },
  })
  .put('/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.putWebhooksByIdParams,
    body: 'Webhook',
    response: {
      200: 'Webhook',
      400: WebhooksModel.putWebhooksByIdResponse400,
      401: WebhooksModel.putWebhooksByIdResponse401,
      403: WebhooksModel.putWebhooksByIdResponse403,
      404: WebhooksModel.putWebhooksByIdResponse404,
    },
    detail: { tags: ['Events'], summary: 'Update account webhook', operationId: 'putWebhooksById' },
  })
  .delete('/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksByIdParams,
    response: {
      204: t.Void(),
      401: WebhooksModel.deleteWebhooksByIdResponse401,
      403: WebhooksModel.deleteWebhooksByIdResponse403,
      404: WebhooksModel.deleteWebhooksByIdResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Delete account webhook',
      operationId: 'deleteWebhooksById',
    },
  })
  .patch('/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.patchWebhooksByIdParams,
    body: 'Webhook',
    response: {
      200: 'Webhook',
      400: WebhooksModel.patchWebhooksByIdResponse400,
      401: WebhooksModel.patchWebhooksByIdResponse401,
      403: WebhooksModel.patchWebhooksByIdResponse403,
      404: WebhooksModel.patchWebhooksByIdResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Partial update account webhook',
      operationId: 'patchWebhooksById',
    },
  })
