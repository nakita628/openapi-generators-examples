import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionModel = {
  listUserSSubscriptionGroupStatusSmsQuery: t.Object({
    subscription_group_id: t.Optional(t.String({ example: '{{subscription_group_id}}' })),
    external_id: t.Optional(t.String({ example: '{{external_identifier}}' })),
    phone: t.Optional(t.String({ example: '+11112223333' })),
  }),
  listUserSSubscriptionGroupSmsQuery: t.Object({
    external_id: t.Optional(t.String({ example: '{{external_id}}' })),
    limit: t.Optional(t.String({ example: '100' })),
    offset: t.Optional(t.String({ example: '1' })),
    phone: t.Optional(t.String({ example: '+11112223333' })),
  }),
} as const

export type SubscriptionModel = {
  [k in keyof typeof SubscriptionModel]: UnwrapSchema<(typeof SubscriptionModel)[k]>
}
