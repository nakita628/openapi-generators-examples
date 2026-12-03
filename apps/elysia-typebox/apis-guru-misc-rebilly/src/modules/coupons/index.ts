import { Elysia } from 'elysia'
import {
  BlankProblemSchema,
  CouponSchema,
  CouponExpirationSchema,
  CouponRestrictionSchema,
  DetailedProblemSchema,
  DiscountSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { CouponsModel } from './model'

export const coupons = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    Coupon: CouponSchema,
    CouponExpiration: CouponExpirationSchema,
    CouponRestriction: CouponRestrictionSchema,
    DetailedProblem: DetailedProblemSchema,
    Discount: DiscountSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/coupons', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CouponsModel.GetCouponCollectionQuery,
    headers: CouponsModel.GetCouponCollectionHeaders,
    response: { 200: CouponsModel.GetCouponCollectionResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Coupons'],
      summary: 'Retrieve a list of coupons',
      description: 'Retrieve a list of coupons.\n',
      operationId: 'GetCouponCollection',
    },
  })
  .post('/coupons', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CouponsModel.PostCouponHeaders,
    body: 'Coupon',
    response: { 201: 'Coupon', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Coupons'],
      summary: 'Create a coupon',
      description: 'Create a coupon.\n',
      operationId: 'PostCoupon',
    },
  })
  .get('/coupons/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.GetCouponParams,
    headers: CouponsModel.GetCouponHeaders,
    response: { 200: 'Coupon', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Coupons'],
      summary: 'Retrieve a coupon',
      description: 'Retrieve a coupon with specified coupon ID string.\n',
      operationId: 'GetCoupon',
    },
  })
  .put('/coupons/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.PutCouponParams,
    headers: CouponsModel.PutCouponHeaders,
    body: 'Coupon',
    response: {
      200: 'Coupon',
      201: 'Coupon',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Coupons'],
      summary: 'Create or update a coupon with predefined coupon ID',
      description: 'Create or update a coupon with predefined coupon ID.\n',
      operationId: 'PutCoupon',
    },
  })
  .post('/coupons/:id/expiration', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.PostCouponExpirationParams,
    headers: CouponsModel.PostCouponExpirationHeaders,
    body: 'CouponExpiration',
    response: {
      201: 'Coupon',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Coupons'],
      summary: "Set a coupon's expiration time",
      description:
        "Set a coupon's expiry time with the specified coupon ID.\nThe expiredTime of a coupon must be greater than its issuedTime.\nThis cannot be performed on expired coupons.\n",
      operationId: 'PostCouponExpiration',
    },
  })
