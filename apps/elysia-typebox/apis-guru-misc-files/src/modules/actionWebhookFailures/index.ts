import { Elysia, t } from 'elysia'
import { ActionWebhookFailuresModel } from './model'

export const actionWebhookFailures = new Elysia().post(
  '/action_webhook_failures/:id/retry',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: ActionWebhookFailuresModel.PostActionWebhookFailuresIdRetryParams,
    response: {
      201: t.Void(),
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
      tags: ['action_webhook_failures'],
      summary: 'retry Action Webhook Failure',
      description: 'retry Action Webhook Failure',
      operationId: 'PostActionWebhookFailuresIdRetry',
    },
  },
)
