import { Elysia, t } from 'elysia'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .put('/webhooks/firehose', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.putWebhooksFirehoseBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Webhooks 🧪'],
      summary: 'Update Firehose Webhook',
      operationId: 'putWebhooksFirehose',
      security: [{ ClientAccessToken: [] }],
    },
  })
  .post('/webhooks/firehose/test', () => { throw new Error('Not implemented') }, {
    response: { default: WebhooksModel.postWebhooksFirehoseTestResponsedefault },
    detail: {
      tags: ['Webhooks 🧪'],
      summary: 'Test Firehose Webhook',
      description: 'Trigger a test payload to be sent to your configured Firehose Webhook url.',
      operationId: 'postWebhooksFirehoseTest',
      security: [{ ClientAccessToken: [] }],
    },
  })
