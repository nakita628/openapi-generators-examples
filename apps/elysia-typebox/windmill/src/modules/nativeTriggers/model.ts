import { t, type UnwrapSchema } from 'elysia'

export const NativeTriggersModel = {
  nativeTriggerWebhookParams: t.Object({
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
    workspace_id: t.String(),
    internal_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  nativeTriggerWebhookBody: t.Object({}),
} as const

export type NativeTriggersModel = {
  [k in keyof typeof NativeTriggersModel]: UnwrapSchema<(typeof NativeTriggersModel)[k]>
}
