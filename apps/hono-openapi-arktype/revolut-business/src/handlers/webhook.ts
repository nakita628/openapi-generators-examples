import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, WebhookV1Schema } from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook',
    describeRoute({
      summary: 'Retrieve a webhook',
      operationId: 'getWebhookV1',
      description:
        'Get your webhook URL.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      deprecated: true,
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'The existing webhook',
          content: {
            'application/json': {
              schema: resolver(WebhookV1Schema),
              example: { url: 'https://www.revolut.com' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      tags: ['Webhooks (v1) (deprecated)'],
    }),
    validator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook',
    describeRoute({
      summary: 'Set a webhook',
      operationId: 'setUpWebhook',
      description:
        'Set up a webhook URL so that event notifications are pushed to the specified URL. Only HTTPS URLs are supported.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      deprecated: true,
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      responses: {
        '204': { description: 'The webhook has been set up' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      tags: ['Webhooks (v1) (deprecated)'],
    }),
    validator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    validator('json', WebhookV1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook',
    describeRoute({
      summary: 'Delete a webhook',
      operationId: 'deleteWebhookV1',
      description:
        'Delete a webhook so that events are not sent to the specified URL any more.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      deprecated: true,
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
      responses: {
        '204': { description: 'The webhook has been deleted' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      tags: ['Webhooks (v1) (deprecated)'],
    }),
    validator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
