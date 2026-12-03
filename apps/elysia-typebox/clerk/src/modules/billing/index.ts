import { Elysia } from 'elysia'
import {
  ApplyCommerceDiscountRequestSchema,
  BillingPriceResponseSchema,
  ClerkErrorSchema,
  ClerkErrorsSchema,
  CommerceCreditsResponseSchema,
  CommerceDiscountRedemptionResponseSchema,
  CommerceDiscountsResponseSchema,
  CommerceMoneyResponseSchema,
  CommercePayerCreditResponseSchema,
  CommercePayerResponseSchema,
  CommercePaymentSourceResponseSchema,
  CommercePerUnitTotalSchema,
  CommercePerUnitTotalTierSchema,
  CommercePlanSchema,
  CommercePriceTransitionDetailsSchema,
  CommercePriceTransitionResponseSchema,
  CommerceProrationCreditDetailResponseSchema,
  CommerceProrationDiscountResponseSchema,
  CommerceSubscriptionCreditResponseSchema,
  CommerceSubscriptionItemSchema,
  CommerceSubscriptionItemNextPaymentResponseSchema,
  CommerceTotalsResponseSchema,
  ExtendFreeTrialRequestSchema,
  FeatureResponseSchema,
  PriceTransitionRequestSchema,
} from '../../components/schemas'
import { BillingModel } from './model'

export const billing = new Elysia()
  .model({
    ApplyCommerceDiscountRequest: ApplyCommerceDiscountRequestSchema,
    BillingPriceResponse: BillingPriceResponseSchema,
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    CommerceCreditsResponse: CommerceCreditsResponseSchema,
    CommerceDiscountRedemptionResponse: CommerceDiscountRedemptionResponseSchema,
    CommerceDiscountsResponse: CommerceDiscountsResponseSchema,
    CommerceMoneyResponse: CommerceMoneyResponseSchema,
    CommercePayerCreditResponse: CommercePayerCreditResponseSchema,
    CommercePayerResponse: CommercePayerResponseSchema,
    CommercePaymentSourceResponse: CommercePaymentSourceResponseSchema,
    CommercePerUnitTotal: CommercePerUnitTotalSchema,
    CommercePerUnitTotalTier: CommercePerUnitTotalTierSchema,
    CommercePlan: CommercePlanSchema,
    CommercePriceTransitionDetails: CommercePriceTransitionDetailsSchema,
    CommercePriceTransitionResponse: CommercePriceTransitionResponseSchema,
    CommerceProrationCreditDetailResponse: CommerceProrationCreditDetailResponseSchema,
    CommerceProrationDiscountResponse: CommerceProrationDiscountResponseSchema,
    CommerceSubscriptionCreditResponse: CommerceSubscriptionCreditResponseSchema,
    CommerceSubscriptionItem: CommerceSubscriptionItemSchema,
    CommerceSubscriptionItemNextPaymentResponse: CommerceSubscriptionItemNextPaymentResponseSchema,
    CommerceTotalsResponse: CommerceTotalsResponseSchema,
    ExtendFreeTrialRequest: ExtendFreeTrialRequestSchema,
    FeatureResponse: FeatureResponseSchema,
    PriceTransitionRequest: PriceTransitionRequestSchema,
  })
  .post(
    '/billing/subscription_items/:subscription_item_id/extend_free_trial',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: BillingModel.ExtendBillingSubscriptionItemFreeTrialParams,
      body: 'ExtendFreeTrialRequest',
      response: {
        200: 'CommerceSubscriptionItem',
        400: 'ClerkErrors',
        401: 'ClerkErrors',
        403: 'ClerkErrors',
        404: 'ClerkErrors',
        422: 'ClerkErrors',
        500: 'ClerkErrors',
      },
      detail: {
        tags: ['Billing'],
        summary: 'Extend free trial for a subscription item',
        description:
          'Extends the free trial period for a specific subscription item to the specified timestamp.\nThe subscription item must be currently in a free trial period, and the plan must support free trials.\nThe timestamp must be in the future and not more than 365 days from the end of the current trial period\nThis operation is idempotent - repeated requests with the same timestamp will not change the trial period.',
        operationId: 'ExtendBillingSubscriptionItemFreeTrial',
      },
    },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/price_transition',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: BillingModel.CreateBillingPriceTransitionParams,
      body: 'PriceTransitionRequest',
      response: {
        200: 'CommercePriceTransitionResponse',
        400: 'ClerkErrors',
        401: 'ClerkErrors',
        403: 'ClerkErrors',
        404: 'ClerkErrors',
        409: 'ClerkErrors',
        422: 'ClerkErrors',
        500: 'ClerkErrors',
      },
      detail: {
        tags: ['Billing'],
        summary: 'Create a price transition for a subscription item',
        description:
          'Creates a price transition for the specified subscription item.\nThis may create an upcoming subscription item or activate immediately depending on plan and payer rules.',
        operationId: 'CreateBillingPriceTransition',
      },
    },
  )
  .post('/billing/subscription_items/:subscription_item_id/discounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BillingModel.ApplyBillingSubscriptionItemDiscountParams,
    body: 'ApplyCommerceDiscountRequest',
    response: {
      200: 'CommerceDiscountRedemptionResponse',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Billing'],
      summary: 'Apply a discount to a subscription item',
      description:
        'Applies an existing discount to a subscription item.\nManual application is an override path: self-serve distribution rules are not enforced.\nAt most one active discount is allowed per subscription item; applying a different\ndiscount replaces the currently active one. Re-applying the same active discount returns a conflict.',
      operationId: 'ApplyBillingSubscriptionItemDiscount',
    },
  })
  .delete(
    '/billing/subscription_items/:subscription_item_id/discounts/:discount_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: BillingModel.RemoveBillingSubscriptionItemDiscountParams,
      response: {
        200: 'CommerceDiscountRedemptionResponse',
        400: 'ClerkErrors',
        401: 'ClerkErrors',
        403: 'ClerkErrors',
        404: 'ClerkErrors',
        409: 'ClerkErrors',
        422: 'ClerkErrors',
        500: 'ClerkErrors',
      },
      detail: {
        tags: ['Billing'],
        summary: 'Remove a discount from a subscription item',
        description:
          "Removes the active discount from a subscription item.\nThe discount_id must match the subscription item's currently active discount.",
        operationId: 'RemoveBillingSubscriptionItemDiscount',
      },
    },
  )
