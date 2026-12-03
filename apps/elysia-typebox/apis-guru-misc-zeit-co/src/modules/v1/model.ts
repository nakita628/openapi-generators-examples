import { t, type UnwrapSchema } from 'elysia'
import { WebhookSchema } from '../../components/schemas'

export const V1Model = {
  getWebhooksQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getWebhooksResponse200: t.Array(WebhookSchema, {
    description: 'An Array of webhooks for the given account',
  }),
  createWebhookQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createWebhookBody: t.Object({
    name: t.String({ description: 'A name to assign to the webhook' }),
    url: t.String({ description: 'The URL ZEIT will post to when events happen' }),
  }),
  deleteWebhooksQuery: t.Object({ teamId: t.Optional(t.String()) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
