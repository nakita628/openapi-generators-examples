import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LanguageSchema,
  MoneySchema,
  PatchRequestSchema,
  PayeePaymentMethodPreferenceSchema,
  PlanCollectionSchema,
  PlanOverrideSchema,
  PlanRequestPOSTSchema,
  PlanSchema,
  ShippingDetailSchema,
  SubscriptionRequestPostSchema,
  SubscriptionReviseResponseSchema,
  SubscriptionSchema,
  TransactionSchema,
  TransactionsListSchema,
  UpdatePricingSchemeRequestListSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BillingPlans: t.procedure
    .input(
      type({
        'product_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'page_size?': 'number.integer >= 1 & number.integer <= 20',
        'page?': 'number.integer >= 1 & number.integer <= 100000',
        'total_required?': 'boolean',
      }),
    )
    .output(PlanCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlans: t.procedure
    .input(PlanRequestPOSTSchema)
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingPlansId: t.procedure
    .input(type({ id: 'string' }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BillingPlansId: t.procedure
    .input(type({ id: 'string', body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPlansIdActivate: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingPlansIdDeactivate: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingPlansIdUpdatePricingSchemes: t.procedure
    .input(type({ id: 'string', pricing_schemes: UpdatePricingSchemeRequestListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptions: t.procedure
    .input(SubscriptionRequestPostSchema)
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSubscriptionsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BillingSubscriptionsId: t.procedure
    .input(type({ id: 'string', body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdRevise: t.procedure
    .input(
      type({
        id: 'string',
        'plan_id?': type('string')
          .and(/^P-[A-Z0-9]*$/)
          .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
          .describe('The unique PayPal-generated ID for the plan.'),
        'quantity?': type('string')
          .and(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The quantity of the product or service in the subscription.'),
        'shipping_amount?': MoneySchema.describe('The shipping charges.'),
        'shipping_address?': ShippingDetailSchema.describe(
          'The shipping address of the subscriber.',
        ),
        'application_context?': type({
          'brand_name?': type('string')
            .and(/^.*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
            .describe(
              'The label that overrides the business name in the PayPal account on the PayPal site.',
            ),
          'locale?': LanguageSchema.describe(
            'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
          ),
          'shipping_preference?': type(
            "'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'",
          ).describe('The location from which the shipping address is derived.'),
          'payment_method?': type({
            'payee_preferred?': PayeePaymentMethodPreferenceSchema,
          }).describe('The customer and merchant payment preferences.'),
          return_url: type('string.url')
            .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
            )
            .describe(
              'The URL where the customer is redirected after the customer approves the payment.',
            ),
          cancel_url: type('string.url')
            .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
            )
            .describe(
              'The URL where the customer is redirected after the customer cancels the payment.',
            ),
        }).describe(
          'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
        ),
        'plan?': PlanOverrideSchema.describe(
          'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object. Any existing overrides will not be carried forward during subscription revise.',
        ),
      }),
    )
    .output(SubscriptionReviseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdSuspend: t.procedure
    .input(
      type({
        id: 'string',
        reason: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The reason for suspension of the Subscription.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdCancel: t.procedure
    .input(
      type({
        id: 'string',
        reason: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The reason for the cancellation of a subscription.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdActivate: t.procedure
    .input(
      type({
        id: 'string',
        'reason?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The reason for activation of a subscription. Required to reactivate the subscription.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionsIdCapture: t.procedure
    .input(
      type({
        id: 'string',
        note: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The reason or note for the subscription charge.'),
        capture_type: type("'OUTSTANDING_BALANCE'").describe('The type of capture.'),
        amount: MoneySchema.describe(
          'The amount of the outstanding balance. This value cannot be greater than the current outstanding balance amount.',
        ),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSubscriptionsIdTransactions: t.procedure
    .input(
      type({
        id: 'string',
        start_time: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        end_time: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(TransactionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
