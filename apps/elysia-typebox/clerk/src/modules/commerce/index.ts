import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  CommerceCreditsResponseSchema,
  CommerceDiscountsResponseSchema,
  CommerceMoneyResponseSchema,
  CommercePayerCreditResponseSchema,
  CommercePayerResponseSchema,
  CommercePaymentSourceResponseSchema,
  CommercePerUnitTotalSchema,
  CommercePerUnitTotalTierSchema,
  CommercePlanSchema,
  CommerceProrationCreditDetailResponseSchema,
  CommerceProrationDiscountResponseSchema,
  CommerceSubscriptionCreditResponseSchema,
  CommerceSubscriptionItemSchema,
  CommerceSubscriptionItemNextPaymentResponseSchema,
  CommerceTotalsResponseSchema,
  FeatureResponseSchema,
  PaginatedCommercePlanResponseSchema,
  PaginatedCommerceSubscriptionItemResponseSchema,
} from '../../components/schemas'
import { CommerceModel } from './model'

export const commerce = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    CommerceCreditsResponse: CommerceCreditsResponseSchema,
    CommerceDiscountsResponse: CommerceDiscountsResponseSchema,
    CommerceMoneyResponse: CommerceMoneyResponseSchema,
    CommercePayerCreditResponse: CommercePayerCreditResponseSchema,
    CommercePayerResponse: CommercePayerResponseSchema,
    CommercePaymentSourceResponse: CommercePaymentSourceResponseSchema,
    CommercePerUnitTotal: CommercePerUnitTotalSchema,
    CommercePerUnitTotalTier: CommercePerUnitTotalTierSchema,
    CommercePlan: CommercePlanSchema,
    CommerceProrationCreditDetailResponse: CommerceProrationCreditDetailResponseSchema,
    CommerceProrationDiscountResponse: CommerceProrationDiscountResponseSchema,
    CommerceSubscriptionCreditResponse: CommerceSubscriptionCreditResponseSchema,
    CommerceSubscriptionItem: CommerceSubscriptionItemSchema,
    CommerceSubscriptionItemNextPaymentResponse: CommerceSubscriptionItemNextPaymentResponseSchema,
    CommerceTotalsResponse: CommerceTotalsResponseSchema,
    FeatureResponse: FeatureResponseSchema,
    PaginatedCommercePlanResponse: PaginatedCommercePlanResponseSchema,
    PaginatedCommerceSubscriptionItemResponse: PaginatedCommerceSubscriptionItemResponseSchema,
  })
  .get('/commerce/plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommerceModel.GetCommercePlanListQuery,
    response: {
      200: 'PaginatedCommercePlanResponse',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      422: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Commerce'],
      summary: 'List all commerce plans',
      description:
        'Returns a list of all commerce plans for the instance. The plans are returned sorted by creation date,\nwith the newest plans appearing first. This includes both free and paid plans. Pagination is supported.',
      operationId: 'GetCommercePlanList',
    },
  })
  .get('/commerce/subscription_items', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommerceModel.GetCommerceSubscriptionItemListQuery,
    response: {
      200: 'PaginatedCommerceSubscriptionItemResponse',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      422: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Commerce'],
      summary: 'List all subscription items',
      description:
        'Returns a list of all subscription items for the instance. The subscription items are returned sorted by creation date,\nwith the newest appearing first. This includes subscriptions for both users and organizations. Pagination is supported.',
      operationId: 'GetCommerceSubscriptionItemList',
    },
  })
  .delete('/commerce/subscription_items/:subscription_item_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommerceModel.CancelCommerceSubscriptionItemParams,
    query: CommerceModel.CancelCommerceSubscriptionItemQuery,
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
      tags: ['Commerce'],
      summary: 'Cancel a subscription item',
      description:
        'Cancel a specific subscription item. The subscription item can be canceled immediately or at the end of the current billing period.',
      operationId: 'CancelCommerceSubscriptionItem',
    },
  })
