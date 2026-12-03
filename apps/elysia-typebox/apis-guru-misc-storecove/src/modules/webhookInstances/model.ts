import { t, type UnwrapSchema } from 'elysia'

export const WebhookInstancesModel = {
  delete_webhook_instanceParams: t.Object({ guid: t.String({ format: 'uuid' }) }),
} as const

export type WebhookInstancesModel = {
  [k in keyof typeof WebhookInstancesModel]: UnwrapSchema<(typeof WebhookInstancesModel)[k]>
}
