import { Elysia, t } from 'elysia'
import { ErrorSchema, WebhookSchema, SubscriptionsSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ Error: ErrorSchema, Webhook: WebhookSchema, Subscriptions: SubscriptionsSchema })
  .get('/webhooks/:endpointId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhookParams,
    response: { 200: 'Webhook', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get webhook',
      description: 'Retrieve a specific webhook.\n\nOAuth Scope: `webhooks:read`.\n',
      operationId: 'getWebhook',
    },
  })
  .delete('/webhooks/:endpointId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhookParams,
    response: { 200: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete webhook',
      description: 'Delete a specific webhook.\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'deleteWebhook',
    },
  })
  .patch('/webhooks/:endpointId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhookParams,
    body: WebhooksModel.updateWebhookBody,
    response: { 200: 'Webhook', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update webhook',
      description: 'Update a specific webhook.\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'updateWebhook',
    },
  })
  .post('/webhooks/:endpointId/test', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.testWebhookParams,
    response: { 202: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Test a webhook',
      description:
        'Test a specific webhook by sending out a test event to the endpoint URL.\nThis endpoint queues the event which is sent out asynchronously.\n\nIf your webhook is configured correctly, within a few seconds your webhook endpoint should receive an event with type of "test".\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'testWebhook',
    },
  })
  .post('/webhooks/:endpointId/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.rotateWebhookSecretParams,
    response: { 200: 'Webhook', 400: 'Error', 403: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Rotate webhook secret',
      description:
        'Rotate and generate a new secret for a specific webhook.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n\nOAuth Scope: `webhooks`.\n',
      operationId: 'rotateWebhookSecret',
    },
  })
