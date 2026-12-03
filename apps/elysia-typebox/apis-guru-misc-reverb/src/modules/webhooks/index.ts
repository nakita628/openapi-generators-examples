import { Elysia, t } from 'elysia'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .get('/webhooks/registrations', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Get webhook registrations',
      description: 'Get webhook registrations',
      operationId: 'getWebhooksRegistrations',
    },
  })
  .post('/webhooks/registrations', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.postWebhooksRegistrationsBody,
    response: { default: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Register a webhook',
      description: 'Register a webhook',
      operationId: 'postWebhooksRegistrations',
    },
  })
  .get('/webhooks/registrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksRegistrationsByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Get details of a webhook registration',
      description: 'Get details of a webhook registration',
      operationId: 'getWebhooksRegistrationsById',
    },
  })
  .delete('/webhooks/registrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksRegistrationsByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Remove a webhook',
      description: 'Remove a webhook',
      operationId: 'deleteWebhooksRegistrationsById',
    },
  })
