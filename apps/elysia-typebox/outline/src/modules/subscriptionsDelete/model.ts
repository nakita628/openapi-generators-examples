import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionsDeleteModel = {
  subscriptionsDeleteBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the subscription.' }),
  }),
  subscriptionsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  subscriptionsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type SubscriptionsDeleteModel = {
  [k in keyof typeof SubscriptionsDeleteModel]: UnwrapSchema<(typeof SubscriptionsDeleteModel)[k]>
}
