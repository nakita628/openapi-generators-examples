import { Elysia, t } from 'elysia'
import {
  CreateWebhookRequestSchema,
  ErrorSchema,
  UpdateWebhookRequestSchema,
  UrlSchema,
  WebhookV2Schema,
  WebhookV2BasicSchema,
  WebhookEventSchema,
  WebhookEventTypeSchema,
  WebhookEventsSchema,
  WebhookSigningSecretRotateRequestSchema,
  WebhooksSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    CreateWebhookRequest: CreateWebhookRequestSchema,
    Error: ErrorSchema,
    UpdateWebhookRequest: UpdateWebhookRequestSchema,
    Url: UrlSchema,
    WebhookV2: WebhookV2Schema,
    WebhookV2Basic: WebhookV2BasicSchema,
    WebhookEvent: WebhookEventSchema,
    WebhookEventType: WebhookEventTypeSchema,
    WebhookEvents: WebhookEventsSchema,
    WebhookSigningSecretRotateRequest: WebhookSigningSecretRotateRequestSchema,
    Webhooks: WebhooksSchema,
  })
  .get('/webhooks', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.getWebhooksHeaders,
    response: { 200: 'Webhooks', default: 'Error' },
    detail: {
      tags: ['Webhooks (v2)'],
      summary: 'Retrieve a list of webhooks',
      description:
        'Get the list of all your existing webhooks and their details.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-list-of-webhooks).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getWebhooks',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/webhooks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.createWebhookHeaders,
    body: 'CreateWebhookRequest',
    response: { 201: 'WebhookV2', 400: 'Error', 422: 'Error', default: 'Error' },
    detail: {
      tags: ['Webhooks (v2)'],
      summary: 'Create a new webhook',
      description:
        'Create a new webhook to receive event notifications to the specified URL. Provide a list of event types that you want to subscribe to and a URL for the webhook.\nOnly HTTPS URLs are supported.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#create-a-webhook).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'createWebhook',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/webhooks/:webhook_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhookParams,
    headers: WebhooksModel.getWebhookHeaders,
    response: { 200: 'WebhookV2', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Webhooks (v2)'],
      summary: 'Retrieve a webhook',
      description:
        'Get the information about a specific webhook by ID.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-specific-webhook).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getWebhook',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/webhooks/:webhook_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhookParams,
    headers: WebhooksModel.deleteWebhookHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Webhooks (v2)'],
      summary: 'Delete a webhook',
      description:
        'Delete a specific webhook.\n\nA successful response does not get any content in return.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#delete-a-webhook).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'deleteWebhook',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .patch('/webhooks/:webhook_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhookParams,
    headers: WebhooksModel.updateWebhookHeaders,
    body: 'UpdateWebhookRequest',
    response: { 200: 'WebhookV2Basic', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Webhooks (v2)'],
      summary: 'Update a webhook',
      description:
        "Update an existing webhook. Change the URL to which event notifications are sent or the list of event types to be notified about.\n\nYou must specify at least one of these two. The fields that you don't specify are not updated.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#update-a-webhook).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'updateWebhook',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .post('/webhooks/:webhook_id/rotate-signing-secret', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.rotateWebhookSigningSecretParams,
    headers: WebhooksModel.rotateWebhookSigningSecretHeaders,
    body: 'WebhookSigningSecretRotateRequest',
    response: { 200: 'WebhookV2', 400: 'Error', 404: 'Error', 422: 'Error', default: 'Error' },
    detail: {
      tags: ['Webhooks (v2)'],
      summary: 'Rotate a webhook signing secret',
      description:
        'Rotate a signing secret for a specific webhook.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#rotate-a-webhook-signing-secret).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'rotateWebhookSigningSecret',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/webhooks/:webhook_id/failed-events', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getFailedWebhookEventsParams,
    query: WebhooksModel.getFailedWebhookEventsQuery,
    headers: WebhooksModel.getFailedWebhookEventsHeaders,
    response: { 200: 'WebhookEvents', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Webhooks (v2)'],
      summary: 'Retrieve a list of failed webhook events',
      description:
        'Get the list of all your failed webhook events, or use the query parameters to filter the results.\n\nThe events are sorted by the `created_at` date in reverse chronological order.\n\nThe returned failed events are **paginated**. \nThe maximum number of events returned per page is specified by the `limit` parameter.\nTo get to the next page, make a new request and use the `created_at` date of the last event returned in the previous response.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-list-of-failed-webhook-events).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getFailedWebhookEvents',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
