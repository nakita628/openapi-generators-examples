import { Elysia, t } from 'elysia'
import { AutoEntitySchema, WebhookTestEntitySchema } from '../../components/schemas'
import { WebhookTestsModel } from './model'

export const webhookTests = new Elysia()
  .model({ AutoEntity: AutoEntitySchema, WebhookTestEntity: WebhookTestEntitySchema })
  .post('/webhook_tests', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhookTestsModel.PostWebhookTestsBody,
    response: {
      201: 'WebhookTestEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['webhook_tests'],
      summary: 'Create Webhook Test',
      description: 'Create Webhook Test',
      operationId: 'PostWebhookTests',
    },
  })
