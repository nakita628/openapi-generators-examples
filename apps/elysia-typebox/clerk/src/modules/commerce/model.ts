import { t, type UnwrapSchema } from 'elysia'

export const CommerceModel = {
  GetCommercePlanListQuery: t.Object({
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    payer_type: t.Optional(t.UnionEnum(['user', 'org'], { default: undefined })),
  }),
  GetCommerceSubscriptionItemListQuery: t.Object({
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    status: t.Optional(
      t.UnionEnum(['active', 'ended', 'past_due', 'upcoming', 'free_trial'], {
        default: undefined,
      }),
    ),
    payer_type: t.Optional(t.UnionEnum(['user', 'org'], { default: undefined })),
    plan_id: t.Optional(t.String()),
    include_free: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String()),
    user_id: t.Optional(t.String()),
    organization_id: t.Optional(t.String()),
  }),
  CancelCommerceSubscriptionItemParams: t.Object({ subscription_item_id: t.String() }),
  CancelCommerceSubscriptionItemQuery: t.Object({
    end_now: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type CommerceModel = {
  [k in keyof typeof CommerceModel]: UnwrapSchema<(typeof CommerceModel)[k]>
}
