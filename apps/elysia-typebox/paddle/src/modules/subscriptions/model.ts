import { t, type UnwrapSchema } from 'elysia'
import {
  MetaSchema,
  PaginatedMetaSchema,
  SubscriptionSchema,
  SubscriptionHistorySchema,
  SubscriptionIncludesSchema,
  SubscriptionPreviewSchema,
  SubscriptionTransactionIncludesSchema,
} from '../../components/schemas'

export const SubscriptionsModel = {
  listSubscriptionHistoryParams: t.Object({
    subscription_id: t.String({
      pattern: '^sub_[a-z\\d]{26}$',
      examples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'],
      title: 'Subscription ID',
      description: 'Unique Paddle ID for this subscription entity, prefixed with `sub_`.',
    }),
  }),
  listSubscriptionHistoryQuery: t.Object({
    action: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'subscription_activated',
            'subscription_address_updated',
            'subscription_billing_cycle_updated',
            'subscription_billing_date_updated',
            'subscription_billing_details_updated',
            'subscription_business_added',
            'subscription_business_removed',
            'subscription_business_updated',
            'subscription_canceled',
            'subscription_collection_mode_updated',
            'subscription_consent_requirement_granted',
            'subscription_created',
            'subscription_currency_updated',
            'subscription_custom_data_updated',
            'subscription_customer_updated',
            'subscription_discount_added',
            'subscription_discount_expired',
            'subscription_discount_removed',
            'subscription_item_added',
            'subscription_item_quantity_updated',
            'subscription_item_removed',
            'subscription_one_off_charge_applied',
            'subscription_past_due',
            'subscription_paused',
            'subscription_payment_attempted',
            'subscription_payment_method_added',
            'subscription_payment_method_removed',
            'subscription_payment_method_updated',
            'subscription_renewed',
            'subscription_resumed',
            'subscription_scheduled_change_added',
            'subscription_scheduled_change_removed',
            'subscription_scheduled_change_updated',
          ],
          {
            title: 'Subscription History Action Query',
            description: 'Used to filter subscription history entries by action type.',
            default: undefined,
          },
        ),
      ),
    ),
    source: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'system',
            'api',
            'dashboard',
            'customer_portal',
            'support_bot',
            'retain',
            'checkout',
            'external_provider',
            'paddle_classic',
            'unknown',
          ],
          { default: undefined },
        ),
      ),
    ),
    actor_type: t.Optional(
      t.Array(
        t.UnionEnum(['customer', 'user', 'api_key', 'paddle_staff', 'publisher', 'system'], {
          default: undefined,
        }),
      ),
    ),
    actor_id: t.Optional(t.Array(t.String())),
    reason: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'cardless_trial_ended',
            'import_issue',
            'missing_consent',
            'seller_request',
            'customer_request',
            'chargeback',
            'eu_withdrawal',
          ],
          { default: undefined },
        ),
      ),
    ),
    occurred_at: t.Optional(t.String()),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
  }),
  listSubscriptionHistoryHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listSubscriptionHistoryResponse200: t.Object({
    data: t.Array(SubscriptionHistorySchema),
    meta: PaginatedMetaSchema,
  }),
  listSubscriptionsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    address_id: t.Optional(t.Array(t.String())),
    collection_mode: t.Optional(t.UnionEnum(['automatic', 'manual'], { default: undefined })),
    customer_id: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    price_id: t.Optional(t.Array(t.String())),
    scheduled_change_action: t.Optional(
      t.Array(t.UnionEnum(['cancel', 'pause', 'resume', 'none'], { default: undefined })),
    ),
    next_billed_at: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'canceled', 'past_due', 'paused', 'trialing'], {
          default: undefined,
        }),
      ),
    ),
  }),
  listSubscriptionsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listSubscriptionsResponse200: t.Object({
    data: t.Array(SubscriptionSchema),
    meta: PaginatedMetaSchema,
  }),
  getSubscriptionParams: t.Object({ subscription_id: t.String() }),
  getSubscriptionQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(['next_transaction', 'recurring_transaction_details'], { default: undefined }),
      ),
    ),
  }),
  getSubscriptionResponse200: t.Object({ data: SubscriptionIncludesSchema, meta: MetaSchema }),
  updateSubscriptionParams: t.Object({ subscription_id: t.String() }),
  updateSubscriptionResponse200: t.Object({ data: SubscriptionSchema, meta: MetaSchema }),
  cancelSubscriptionParams: t.Object({ subscription_id: t.String() }),
  cancelSubscriptionResponse200: t.Object({ data: SubscriptionSchema, meta: MetaSchema }),
  pauseSubscriptionParams: t.Object({ subscription_id: t.String() }),
  pauseSubscriptionResponse200: t.Object({ data: SubscriptionSchema, meta: MetaSchema }),
  resumeSubscriptionParams: t.Object({ subscription_id: t.String() }),
  resumeSubscriptionResponse200: t.Object({ data: SubscriptionSchema, meta: MetaSchema }),
  activateSubscriptionParams: t.Object({ subscription_id: t.String() }),
  activateSubscriptionResponse200: t.Object({ data: SubscriptionSchema, meta: MetaSchema }),
  getSubscriptionUpdatePaymentMethodTransactionParams: t.Object({ subscription_id: t.String() }),
  getSubscriptionUpdatePaymentMethodTransactionResponse200: t.Object({
    data: SubscriptionTransactionIncludesSchema,
    meta: MetaSchema,
  }),
  previewSubscriptionUpdateParams: t.Object({ subscription_id: t.String() }),
  previewSubscriptionUpdateResponse200: t.Object({
    data: SubscriptionPreviewSchema,
    meta: MetaSchema,
  }),
  createSubscriptionChargeParams: t.Object({ subscription_id: t.String() }),
  createSubscriptionChargeResponse201: t.Object({ data: SubscriptionSchema, meta: MetaSchema }),
  previewSubscriptionChargeParams: t.Object({ subscription_id: t.String() }),
  previewSubscriptionChargeResponse200: t.Object({
    data: SubscriptionPreviewSchema,
    meta: MetaSchema,
  }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
