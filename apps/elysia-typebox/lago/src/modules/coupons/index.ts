import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CouponSchema,
  CouponBaseInputSchema,
  CouponCreateInputSchema,
  CouponObjectSchema,
  CouponUpdateInputSchema,
  CouponsPaginatedSchema,
  CurrencyOrNullSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { CouponsModel } from './model'

export const coupons = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorNotAllowed: ApiErrorNotAllowedSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    Coupon: CouponSchema,
    CouponBaseInput: CouponBaseInputSchema,
    CouponCreateInput: CouponCreateInputSchema,
    CouponObject: CouponObjectSchema,
    CouponUpdateInput: CouponUpdateInputSchema,
    CouponsPaginated: CouponsPaginatedSchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/coupons', ({ query }) => { throw new Error('Not implemented') }, {
    query: CouponsModel.findAllCouponsQuery,
    response: { 200: 'CouponsPaginated', 401: 'ApiErrorUnauthorized' },
    detail: {
      tags: ['coupons'],
      summary: 'List all coupons',
      description: 'This endpoint is used to list all existing coupons.',
      operationId: 'findAllCoupons',
    },
  })
  .post('/coupons', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CouponCreateInput',
    response: {
      200: 'Coupon',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Create a coupon',
      description:
        'This endpoint is used to create a coupon that can be then attached to a customer to create a discount.',
      operationId: 'createCoupon',
    },
  })
  .get('/coupons/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.findCouponParams,
    response: { 200: 'Coupon', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['coupons'],
      summary: 'Retrieve a coupon',
      description: 'This endpoint is used to retrieve a specific coupon.',
      operationId: 'findCoupon',
    },
  })
  .put('/coupons/:code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.updateCouponParams,
    body: 'CouponUpdateInput',
    response: {
      200: 'Coupon',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Update a coupon',
      description:
        'This endpoint is used to update a coupon that can be then attached to a customer to create a discount.\n\nOnce the coupon has been applied to at least one customer, only `name`, `description`, `expiration` and `expiration_at` are updated. The other fields in the payload are ignored.',
      operationId: 'updateCoupon',
    },
  })
  .delete('/coupons/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.destroyCouponParams,
    response: { 200: 'Coupon', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['coupons'],
      summary: 'Delete a coupon',
      description: 'This endpoint is used to delete a coupon.',
      operationId: 'destroyCoupon',
    },
  })
