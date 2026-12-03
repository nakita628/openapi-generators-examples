import { Elysia, t } from 'elysia'
import { WebhooksModel } from './model'

export const webhooks = new Elysia().post('/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
  query: WebhooksModel.createWebhookQuery,
  body: WebhooksModel.createWebhookBody,
  response: { 200: t.Void() },
  detail: {
    tags: ['Webhooks'],
    summary: 'Create Webhook',
    description:
      "Create a webhook that triggers a collection with your custom payload.\n\nYou can specify the webhook name and the collection to trigger by using the following attributes of the `webhook` object on your JSON body:\n\n* `name`: the name of the webhook that you're creating.\n* `collection`: the ID of the collection that you want to trigger once this webhook is called.\n\nOnce created, the webhook URL can be retrieved by accessing the `webhookUrl` attribute of the `webhook` object on the response JSON payload.",
    operationId: 'createWebhook',
  },
})
