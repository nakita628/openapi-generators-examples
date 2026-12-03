import { Elysia, t } from 'elysia'
import { ErrorSchema, WebhookV1Schema } from '../../components/schemas'
import { WebhookModel } from './model'

export const webhook = new Elysia()
  .model({ Error: ErrorSchema, WebhookV1: WebhookV1Schema })
  .get('/webhook', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: WebhookModel.getWebhookV1Headers,
    response: { 200: 'WebhookV1', default: 'Error' },
    detail: {
      tags: ['Webhooks (v1) (deprecated)'],
      summary: 'Retrieve a webhook',
      description:
        'Get your webhook URL.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getWebhookV1',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/webhook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhookModel.setUpWebhookHeaders,
    body: 'WebhookV1',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Webhooks (v1) (deprecated)'],
      summary: 'Set a webhook',
      description:
        'Set up a webhook URL so that event notifications are pushed to the specified URL. Only HTTPS URLs are supported.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'setUpWebhook',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
  .delete('/webhook', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: WebhookModel.deleteWebhookV1Headers,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Webhooks (v1) (deprecated)'],
      summary: 'Delete a webhook',
      description:
        'Delete a webhook so that events are not sent to the specified URL any more.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'deleteWebhookV1',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
