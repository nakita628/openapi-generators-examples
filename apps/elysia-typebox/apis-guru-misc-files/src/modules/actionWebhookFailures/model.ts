import { t, type UnwrapSchema } from 'elysia'

export const ActionWebhookFailuresModel = {
  PostActionWebhookFailuresIdRetryParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type ActionWebhookFailuresModel = {
  [k in keyof typeof ActionWebhookFailuresModel]: UnwrapSchema<
    (typeof ActionWebhookFailuresModel)[k]
  >
}
