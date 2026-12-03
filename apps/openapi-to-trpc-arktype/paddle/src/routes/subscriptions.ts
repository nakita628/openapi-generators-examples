import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressIdSchema,
  BillingDetailsUpdateSchema,
  BusinessIdSchema,
  CollectionModeQuerySchema,
  CollectionModeSchema,
  CurrencyCodeSchema,
  CustomDataSchema,
  CustomerIdSchema,
  EffectiveFromSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ScheduledChangeActionQuerySchema,
  SubscriptionChargeItemsSchema,
  SubscriptionHistoryActionQuerySchema,
  SubscriptionHistoryActorTypeQuerySchema,
  SubscriptionHistoryReasonQuerySchema,
  SubscriptionHistorySchema,
  SubscriptionHistorySourceQuerySchema,
  SubscriptionIdSchema,
  SubscriptionIncludeEnumSchema,
  SubscriptionIncludesSchema,
  SubscriptionOnPaymentFailureSchema,
  SubscriptionOnResumeSchema,
  SubscriptionPreviewSchema,
  SubscriptionResumeSchema,
  SubscriptionSchema,
  SubscriptionStatusQuerySchema,
  SubscriptionTransactionIncludesSchema,
  SubscriptionUpdateDiscountSchema,
  SubscriptionUpdateItemsSchema,
  SubscriptionUpdateProrationBillingModeSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptionsSubscriptionIdHistory: t.procedure
    .input(
      type({
        subscription_id: SubscriptionIdSchema,
        'action?': type(SubscriptionHistoryActionQuerySchema).array(),
        'source?': type(SubscriptionHistorySourceQuerySchema).array(),
        'actor_type?': type(SubscriptionHistoryActorTypeQuerySchema).array(),
        'actor_id?': 'string[]',
        'reason?': type(SubscriptionHistoryReasonQuerySchema).array(),
        'occurred_at?': 'string',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
      }),
    )
    .output(type({ data: type(SubscriptionHistorySchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptions: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'address_id?': 'string[]',
        'collection_mode?': CollectionModeQuerySchema,
        'customer_id?': 'string[]',
        'order_by?': 'string',
        'price_id?': 'string[]',
        'scheduled_change_action?': type(ScheduledChangeActionQuerySchema).array(),
        'next_billed_at?': 'string[] | null',
        'status?': type(SubscriptionStatusQuerySchema).array(),
      }),
    )
    .output(type({ data: type(SubscriptionSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(
      type({ 'include?': type(SubscriptionIncludeEnumSchema).array(), subscription_id: 'string' }),
    )
    .output(type({ data: SubscriptionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscription_id: 'string',
        'customer_id?': CustomerIdSchema.describe(
          'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
        ),
        'address_id?': AddressIdSchema.describe(
          'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
        ),
        'business_id?': type(BusinessIdSchema)
          .or('null')
          .describe(
            'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
          ),
        'currency_code?': CurrencyCodeSchema.describe(
          'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
        ),
        'next_billed_at?': TimestampSchema.describe(
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
        ),
        'discount?': type(SubscriptionUpdateDiscountSchema)
          .or('null')
          .describe(
            'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
          ),
        'collection_mode?': CollectionModeSchema.describe(
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
        ),
        'billing_details?': type(BillingDetailsUpdateSchema)
          .or('null')
          .describe(
            'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
          ),
        'scheduled_change?': type('null').describe(
          "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
        ),
        'items?': type(type(SubscriptionUpdateItemsSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
          ),
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
        'proration_billing_mode?': SubscriptionUpdateProrationBillingModeSchema,
        'on_payment_failure?': SubscriptionOnPaymentFailureSchema,
      }),
    )
    .output(type({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      type({ subscription_id: 'string', 'effective_from?': type(EffectiveFromSchema).or('null') }),
    )
    .output(type({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPause: t.procedure
    .input(
      type({
        subscription_id: 'string',
        'effective_from?': type(EffectiveFromSchema).or('null'),
        'resume_at?': type(TimestampSchema)
          .or('null')
          .describe(
            'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
          ),
        'on_resume?': SubscriptionOnResumeSchema,
      }),
    )
    .output(type({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResume: t.procedure
    .input(type({ subscription_id: 'string', body: SubscriptionResumeSchema }))
    .output(type({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdActivate: t.procedure
    .input(type({ subscription_id: 'string' }))
    .output(type({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUpdatePaymentMethodTransaction: t.procedure
    .input(type({ subscription_id: 'string' }))
    .output(type({ data: SubscriptionTransactionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionIdPreview: t.procedure
    .input(
      type({
        subscription_id: 'string',
        'customer_id?': CustomerIdSchema.describe(
          'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
        ),
        'address_id?': AddressIdSchema.describe(
          'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
        ),
        'business_id?': type(BusinessIdSchema)
          .or('null')
          .describe(
            'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
          ),
        'currency_code?': CurrencyCodeSchema.describe(
          'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
        ),
        'next_billed_at?': TimestampSchema.describe(
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
        ),
        'discount?': type(SubscriptionUpdateDiscountSchema)
          .or('null')
          .describe(
            'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
          ),
        'collection_mode?': CollectionModeSchema.describe(
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
        ),
        'billing_details?': type(BillingDetailsUpdateSchema)
          .or('null')
          .describe(
            'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
          ),
        'scheduled_change?': type('null').describe(
          "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
        ),
        'items?': type(type(SubscriptionUpdateItemsSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
          ),
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
        'proration_billing_mode?': SubscriptionUpdateProrationBillingModeSchema,
        'on_payment_failure?': SubscriptionOnPaymentFailureSchema,
      }),
    )
    .output(type({ data: SubscriptionPreviewSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCharge: t.procedure
    .input(
      type({
        subscription_id: 'string',
        effective_from: EffectiveFromSchema.describe('When one-time charges should be billed.'),
        items: type(type(SubscriptionChargeItemsSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
          ),
        'on_payment_failure?': SubscriptionOnPaymentFailureSchema,
      }),
    )
    .output(type({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChargePreview: t.procedure
    .input(
      type({
        subscription_id: 'string',
        effective_from: EffectiveFromSchema.describe('When one-time charges should be billed.'),
        items: type(type(SubscriptionChargeItemsSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
          ),
        'on_payment_failure?': SubscriptionOnPaymentFailureSchema,
      }),
    )
    .output(type({ data: SubscriptionPreviewSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
