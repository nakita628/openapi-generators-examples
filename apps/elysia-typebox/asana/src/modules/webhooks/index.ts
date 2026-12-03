import { Elysia } from 'elysia'
import {
  AsanaNamedResourceSchema,
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  WebhookCompactSchema,
  WebhookFilterSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookUpdateRequestSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AsanaNamedResource: AsanaNamedResourceSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    WebhookCompact: WebhookCompactSchema,
    WebhookFilter: WebhookFilterSchema,
    WebhookRequest: WebhookRequestSchema,
    WebhookResponse: WebhookResponseSchema,
    WebhookUpdateRequest: WebhookUpdateRequestSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.getWebhooksQuery,
    response: {
      200: WebhooksModel.getWebhooksResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get multiple webhooks',
      description:
        '<b>Required scope: </b><code>webhooks:read</code>\n\nGet the compact representation of all webhooks your app has registered for the authenticated user in the given workspace.',
      operationId: 'getWebhooks',
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:read'] }],
    },
  })
  .post('/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.createWebhookQuery,
    body: WebhooksModel.createWebhookBody,
    response: {
      201: WebhooksModel.createWebhookResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Establish a webhook',
      description:
        '<b>Required scope: </b><code>webhooks:write</code>\n\nEstablishing a webhook is a two-part process. First, a simple HTTP POST\nrequest initiates the creation similar to creating any other resource.\n\nNext, in the middle of this request comes the confirmation handshake.\nWhen a webhook is created, we will send a test POST to the target with an\n`X-Hook-Secret` header. The target must respond with a `200 OK` or `204\nNo Content` and a matching `X-Hook-Secret` header to confirm that this\nwebhook subscription is indeed expected. We strongly recommend storing\nthis secret to be used to verify future webhook event signatures.\n\nThe POST request to create the webhook will then return with the status\nof the request. If you do not acknowledge the webhook’s confirmation\nhandshake it will fail to setup, and you will receive an error in\nresponse to your attempt to create it. This means you need to be able to\nreceive and complete the webhook *while* the POST request is in-flight\n(in other words, have a server that can handle requests asynchronously).\n\nInvalid hostnames like localhost will receive a 403 Forbidden status code.\n\n```\n# Request\ncurl -H "Authorization: Bearer <personal_access_token>" \\\n-X POST https://app.asana.com/api/1.0/webhooks \\\n-d "resource=8675309" \\\n-d "target=https://example.com/receive-webhook/7654"\n```\n\n```\n# Handshake sent to https://example.com/\nPOST /receive-webhook/7654\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Handshake response sent by example.com\nHTTP/1.1 200\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Response\nHTTP/1.1 201\n{\n  "data": {\n    "gid": "43214",\n    "resource": {\n      "gid": "8675309",\n      "name": "Bugs"\n    },\n    "target": "https://example.com/receive-webhook/7654",\n    "active": false,\n    "last_success_at": null,\n    "last_failure_at": null,\n    "last_failure_content": null\n  },\n  "X-Hook-Secret": "b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81"\n}\n```',
      operationId: 'createWebhook',
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:write'] }],
    },
  })
  .get('/webhooks/:webhook_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhookParams,
    query: WebhooksModel.getWebhookQuery,
    response: {
      200: WebhooksModel.getWebhookResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      description:
        '<b>Required scope: </b><code>webhooks:read</code>\n\nReturns the full record for the given webhook.',
      operationId: 'getWebhook',
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:read'] }],
    },
  })
  .put('/webhooks/:webhook_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhookParams,
    query: WebhooksModel.updateWebhookQuery,
    body: WebhooksModel.updateWebhookBody,
    response: {
      200: WebhooksModel.updateWebhookResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description:
        "<b>Required scope: </b><code>webhooks:write</code>\n\nAn existing webhook's filters can be updated by making a PUT request on the URL for that webhook. Note that the webhook's previous `filters` array will be completely overwritten by the `filters` sent in the PUT request.",
      operationId: 'updateWebhook',
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:write'] }],
    },
  })
  .delete('/webhooks/:webhook_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhookParams,
    query: WebhooksModel.deleteWebhookQuery,
    response: {
      200: WebhooksModel.deleteWebhookResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description:
        '<b>Required scope: </b><code>webhooks:delete</code>\n\nThis method *permanently* removes a webhook. Note that it may be possible to receive a request that was already in flight after deleting the webhook, but no further requests will be issued.',
      operationId: 'deleteWebhook',
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:delete'] }],
    },
  })
