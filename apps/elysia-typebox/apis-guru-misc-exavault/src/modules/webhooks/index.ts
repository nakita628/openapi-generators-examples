import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountAttributesSchema,
  BrandingSettingsSchema,
  EmptyResponseSchema,
  PlanDetailsSchema,
  QuotaSchema,
  ResourceSchema,
  ResourceAttributesSchema,
  WebhookSchema,
  WebhookAttributesSchema,
  WebhookCollectionResponseSchema,
  WebhookResponseSchema,
  WebhookTriggersSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Account: AccountSchema,
    AccountAttributes: AccountAttributesSchema,
    BrandingSettings: BrandingSettingsSchema,
    EmptyResponse: EmptyResponseSchema,
    PlanDetails: PlanDetailsSchema,
    Quota: QuotaSchema,
    Resource: ResourceSchema,
    ResourceAttributes: ResourceAttributesSchema,
    Webhook: WebhookSchema,
    WebhookAttributes: WebhookAttributesSchema,
    WebhookCollectionResponse: WebhookCollectionResponseSchema,
    WebhookResponse: WebhookResponseSchema,
    WebhookTriggers: WebhookTriggersSchema,
  })
  .get('/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.getWehooksListQuery,
    headers: WebhooksModel.getWehooksListHeaders,
    response: { 200: 'WebhookCollectionResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get Webhooks List',
      description:
        'Returns a list of Webhooks. By default, this will return metadata on all Webhooks within the account. ',
      operationId: 'getWehooksList',
    },
  })
  .post('/webhooks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.addWebhookHeaders,
    body: WebhooksModel.addWebhookBody,
    response: { 201: 'WebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Add A New Webhook',
      description:
        'Create a new Webhook on your account. Creating a Webhook will require an endpoint URL, a path, what events should trigger a webhook, and what request version to use. ',
      operationId: 'addWebhook',
    },
  })
  .post('/webhooks/regenerate-token/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.regenerateWebhookTokenParams,
    headers: WebhooksModel.regenerateWebhookTokenHeaders,
    response: { 200: 'WebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Regenerate security token',
      description:
        'This endpoint will allow you to regenerate the security token for a webhook if you believe it’s been compromised in any way. ',
      operationId: 'regenerateWebhookToken',
    },
  })
  .post('/webhooks/resend/:activityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.resendWebhookActivityEntryParams,
    headers: WebhooksModel.resendWebhookActivityEntryHeaders,
    response: { 200: 'EmptyResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Resend a webhook message',
      description:
        'This endpoint will allow you to resend a webhook that was previously sent. Resent webhooks will send exactly the same as the original webhook with the exception of the “sent” timestamp. Activity IDs can be retrieve from the webhook logs in your account or via GET /activity/webhooks',
      operationId: 'resendWebhookActivityEntry',
    },
  })
  .get('/webhooks/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhookByIdParams,
    query: WebhooksModel.getWebhookByIdQuery,
    headers: WebhooksModel.getWebhookByIdHeaders,
    response: { 200: 'WebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get info for a webhook',
      description:
        'Returns the metadata for a specific webhook. Webhook IDs can be retrieve from GET /webhooks',
      operationId: 'getWebhookById',
    },
  })
  .delete('/webhooks/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhookParams,
    headers: WebhooksModel.deleteWebhookHeaders,
    response: { 200: 'EmptyResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description:
        'Deleted the specified webhook. This will not affect logs or any resources the webhook is connected to. ',
      operationId: 'deleteWebhook',
    },
  })
  .patch('/webhooks/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhookParams,
    headers: WebhooksModel.updateWebhookHeaders,
    body: WebhooksModel.updateWebhookBody,
    response: { 200: 'WebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description:
        'Update the specified webhook. Updated webhooks will take effect immediately and could impact active workflows. Please be certain the webhook is not currently in use prior to updating. \n\nYou only need to send the portions of the webhook configuration you wish to change, rather than the entire webhook object.',
      operationId: 'updateWebhook',
    },
  })
