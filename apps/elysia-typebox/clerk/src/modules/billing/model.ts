import { t, type UnwrapSchema } from 'elysia'

export const BillingModel = {
  ExtendBillingSubscriptionItemFreeTrialParams: t.Object({ subscription_item_id: t.String() }),
  CreateBillingPriceTransitionParams: t.Object({ subscription_item_id: t.String() }),
  ApplyBillingSubscriptionItemDiscountParams: t.Object({ subscription_item_id: t.String() }),
  RemoveBillingSubscriptionItemDiscountParams: t.Object({
    subscription_item_id: t.String(),
    discount_id: t.String(),
  }),
} as const

export type BillingModel = {
  [k in keyof typeof BillingModel]: UnwrapSchema<(typeof BillingModel)[k]>
}
