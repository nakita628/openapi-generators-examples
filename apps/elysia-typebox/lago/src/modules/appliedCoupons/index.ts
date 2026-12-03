import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  AppliedCouponSchema,
  AppliedCouponInputSchema,
  AppliedCouponObjectSchema,
  AppliedCouponObjectExtendedSchema,
  AppliedCouponsPaginatedSchema,
  CreditObjectSchema,
  CurrencySchema,
  CurrencyOrNullSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { AppliedCouponsModel } from './model'

export const appliedCoupons = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorNotAllowed: ApiErrorNotAllowedSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    AppliedCoupon: AppliedCouponSchema,
    AppliedCouponInput: AppliedCouponInputSchema,
    AppliedCouponObject: AppliedCouponObjectSchema,
    AppliedCouponObjectExtended: AppliedCouponObjectExtendedSchema,
    AppliedCouponsPaginated: AppliedCouponsPaginatedSchema,
    CreditObject: CreditObjectSchema,
    Currency: CurrencySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/applied_coupons', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppliedCouponsModel.findAllAppliedCouponsQuery,
    response: { 200: 'AppliedCouponsPaginated', 401: 'ApiErrorUnauthorized' },
    detail: {
      tags: ['coupons'],
      summary: 'List all applied coupons',
      description:
        'This endpoint is used to list all applied coupons. You can filter by coupon status and by customer.',
      operationId: 'findAllAppliedCoupons',
    },
  })
  .post('/applied_coupons', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppliedCouponInput',
    response: {
      200: 'AppliedCoupon',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Apply a coupon to a customer',
      description:
        'This endpoint is used to apply a specific coupon to a customer, before or during a subscription.',
      operationId: 'applyCoupon',
    },
  })
