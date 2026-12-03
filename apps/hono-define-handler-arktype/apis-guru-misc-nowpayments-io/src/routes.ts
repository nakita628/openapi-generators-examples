import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getV1EstimateHandler = defineHandler({
  query: {
    '~standard': type({
      'amount?': 'string',
      'currency_from?': 'string',
      'currency_to?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'amount_from?': 'number',
      'currency_from?': 'string',
      'currency_to?': 'string',
      'estimated_amount?': 'number',
    })['~standard'],
  },
})

export const getV1MinAmountHandler = defineHandler({
  query: {
    '~standard': type({ 'currency_from?': 'string', 'currency_to?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'currency_from?': 'string',
      'currency_to?': 'string',
      'fiat_equivalent?': 'number',
      'min_amount?': 'number',
    })['~standard'],
  },
})

export const getV1PaymentIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': 'string',
      'page?': 'string',
      'sortBy?': 'string',
      'orderBy?': 'string',
      'dateFrom?': 'string',
      'dateTo?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postV1PaymentIdUpdateMerchantEstimateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'expiration_estimate_date?': 'string',
      'id?': 'string',
      'pay_amount?': 'number',
      'token_id?': 'string',
    })['~standard'],
  },
})

export const getV1PaymentPaymentIdHandler = defineHandler({
  param: { '~standard': type({ payment_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postV1PayoutWithdrawalsIdVerifyHandler = defineHandler({
  param: { '~standard': type({ 'withdrawals-id': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': type({ 'verification_code?': 'string' })['~standard'] },
})

export const getV1SubPartnerHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'offset?': 'string',
      'limit?': 'string',
      'order?': 'string',
    })['~standard'],
  },
})

export const getV1SubPartnerBalanceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({
        'balances?': type({
          'usddtrc20?': type({ 'amount?': 'number', 'pendingAmount?': 'number' }),
          'usdtbsc?': type({ 'amount?': 'number', 'pendingAmount?': 'number' }),
        }),
        'subPartnerId?': 'string',
      }),
    })['~standard'],
  },
})

export const getV1SubPartnerTransferIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1SubPartnerTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'status?': 'string',
      'limit?': 'string',
      'offset?': 'string',
      'order?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1SubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': 'string',
      'subscription_plan_id?': 'string',
      'is_active?': 'string',
      'limit?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1SubscriptionsPlansHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1SubscriptionsPlansPlanIdHandler = defineHandler({
  param: { '~standard': type({ 'plan-id': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchV1SubscriptionsPlansPlanIdHandler = defineHandler({
  param: { '~standard': type({ 'plan-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'amount?': 'number',
      'currency?': 'string',
      'interval_day?': 'number',
      'title?': 'string',
    })['~standard'],
  },
})

export const getV1SubscriptionsSubIdHandler = defineHandler({
  param: { '~standard': type({ sub_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteV1SubscriptionsSubIdHandler = defineHandler({
  param: { '~standard': type({ sub_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'result?': 'string' })['~standard'] },
})
