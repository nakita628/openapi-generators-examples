import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Estimate: t.procedure
    .input(type({ 'amount?': 'string', 'currency_from?': 'string', 'currency_to?': 'string' }))
    .output(
      type({
        'amount_from?': 'number',
        'currency_from?': 'string',
        'currency_to?': 'string',
        'estimated_amount?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MinAmount: t.procedure
    .input(type({ 'currency_from?': 'string', 'currency_to?': 'string' }))
    .output(
      type({
        'currency_from?': 'string',
        'currency_to?': 'string',
        'fiat_equivalent?': 'number',
        'min_amount?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payment: t.procedure
    .input(
      type({
        'limit?': 'string',
        'page?': 'string',
        'sortBy?': 'string',
        'orderBy?': 'string',
        'dateFrom?': 'string',
        'dateTo?': 'string',
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'actually_paid?': 'number',
            'order_description?': 'string',
            'order_id?': 'string',
            'outcome_amount?': 'number',
            'outcome_currency?': 'string',
            'pay_address?': 'string',
            'pay_amount?': 'number',
            'pay_currency?': 'string',
            'payment_id?': 'number',
            'payment_status?': 'string',
            'price_amount?': 'number',
            'price_currency?': 'string',
            'purchase_id?': 'string',
          }),
        ).array(),
        'limit?': 'number',
        'page?': 'number',
        'pagesCount?': 'number',
        'total?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIdUpdateMerchantEstimate: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'expiration_estimate_date?': 'string',
        'id?': 'string',
        'pay_amount?': 'number',
        'token_id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentPaymentId: t.procedure
    .input(type({ payment_id: 'string' }))
    .output(
      type({
        'actually_paid?': 'number',
        'created_at?': 'string',
        'order_description?': 'string',
        'order_id?': 'string',
        'outcome_amount?': 'number',
        'outcome_currency?': 'string',
        'pay_address?': 'string',
        'pay_amount?': 'number',
        'pay_currency?': 'string',
        'payment_id?': 'number',
        'payment_status?': 'string',
        'price_amount?': 'number',
        'price_currency?': 'string',
        'purchase_id?': 'string',
        'updated_at?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutWithdrawalsIdVerify: t.procedure
    .input(type({ 'withdrawals-id': 'string', 'verification_code?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartner: t.procedure
    .input(type({ 'id?': 'string', 'offset?': 'string', 'limit?': 'string', 'order?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerBalanceId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'result?': type({
          'balances?': type({
            'usddtrc20?': type({ 'amount?': 'number', 'pendingAmount?': 'number' }),
            'usdtbsc?': type({ 'amount?': 'number', 'pendingAmount?': 'number' }),
          }),
          'subPartnerId?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerTransferId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'result?': type({
          'amount?': 'string',
          'created_at?': 'string',
          'currency?': 'string',
          'from_sub_id?': 'string',
          'id?': 'string',
          'status?': 'string',
          'to_sub_id?': 'string',
          'updated_at?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubPartnerTransfers: t.procedure
    .input(
      type({
        'id?': 'string',
        'status?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'order?': 'string',
      }),
    )
    .output(
      type({
        'count?': 'number',
        'result?': type(
          type({
            'amount?': 'string',
            'created_at?': 'string',
            'currency?': 'string',
            'from_sub_id?': 'string',
            'id?': 'string',
            'status?': 'string',
            'to_sub_id?': 'string',
            'updated_at?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Subscriptions: t.procedure
    .input(
      type({
        'status?': 'string',
        'subscription_plan_id?': 'string',
        'is_active?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(
      type({
        'count?': 'number',
        'result?': type(
          type({
            'created_at?': 'string',
            'expire_date?': 'string',
            'id?': 'string',
            'is_active?': 'boolean',
            'status?': 'string',
            'subscriber?': type({ 'email?': 'string', 'sub_partner_id?': 'string' }),
            'subscription_plan_id?': 'string',
            'updated_at?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsPlans: t.procedure
    .input(type({ 'limit?': 'string', 'offset?': 'string' }))
    .output(
      type({
        'count?': 'number',
        'result?': type(
          type({
            'amount?': 'number',
            'cancel_url?': 'unknown | null',
            'created_at?': 'string',
            'currency?': 'string',
            'id?': 'string',
            'interval_day?': 'string',
            'ipn_callback_url?': 'unknown | null',
            'partially_paid_url?': 'unknown | null',
            'success_url?': 'unknown | null',
            'title?': 'string',
            'updated_at?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsPlansPlanId: t.procedure
    .input(type({ 'plan-id': 'string' }))
    .output(
      type({
        'result?': type({
          'amount?': 'number',
          'cancel_url?': 'unknown | null',
          'created_at?': 'string',
          'currency?': 'string',
          'id?': 'string',
          'interval_day?': 'string',
          'ipn_callback_url?': 'unknown | null',
          'partially_paid_url?': 'unknown | null',
          'success_url?': 'unknown | null',
          'title?': 'string',
          'updated_at?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsPlansPlanId: t.procedure
    .input(
      type({
        'plan-id': 'string',
        'amount?': 'number',
        'currency?': 'string',
        'interval_day?': 'number',
        'title?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubId: t.procedure
    .input(type({ sub_id: 'string' }))
    .output(
      type({
        'result?': type({
          'created_at?': 'string',
          'expire_date?': 'string',
          'id?': 'string',
          'is_active?': 'boolean',
          'status?': 'string',
          'subscriber?': type({ 'sub_partner_id?': 'string' }),
          'subscription_plan_id?': 'string',
          'updated_at?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubId: t.procedure
    .input(type({ sub_id: 'string' }))
    .output(type({ 'result?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
