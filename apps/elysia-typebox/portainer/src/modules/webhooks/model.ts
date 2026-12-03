import { t, type UnwrapSchema } from 'elysia'
import { PortainerWebhookSchema } from '../../components/schemas'

export const WebhooksModel = {
  getWebhooksQuery: t.Object({ filters: t.Optional(t.String()) }),
  getWebhooksResponse200: t.Array(PortainerWebhookSchema),
  putWebhooksByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postWebhooksByIdParams: t.Object({ id: t.String() }),
  deleteWebhooksByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
