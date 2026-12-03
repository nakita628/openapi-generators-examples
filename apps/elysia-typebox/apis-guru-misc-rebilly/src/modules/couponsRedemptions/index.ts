import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  CouponRedemptionSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  RedemptionRestrictionSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { CouponsRedemptionsModel } from './model'

export const couponsRedemptions = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CouponRedemption: CouponRedemptionSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    RedemptionRestriction: RedemptionRestrictionSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/coupons-redemptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CouponsRedemptionsModel.GetCouponRedemptionCollectionQuery,
    headers: CouponsRedemptionsModel.GetCouponRedemptionCollectionHeaders,
    response: {
      200: CouponsRedemptionsModel.GetCouponRedemptionCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Coupons'],
      summary: 'Retrieve a list of coupon redemptions',
      operationId: 'GetCouponRedemptionCollection',
    },
  })
  .post('/coupons-redemptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CouponsRedemptionsModel.PostCouponRedemptionHeaders,
    body: 'CouponRedemption',
    response: { 201: 'CouponRedemption', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Coupons'],
      summary: 'Redeem a coupon',
      description: 'Redeem a coupon.\n',
      operationId: 'PostCouponRedemption',
    },
  })
  .get('/coupons-redemptions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CouponsRedemptionsModel.GetCouponRedemptionParams,
    headers: CouponsRedemptionsModel.GetCouponRedemptionHeaders,
    response: { 200: 'CouponRedemption', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Coupons'],
      summary: 'Retrieve a coupon redemption with specified identifier string',
      operationId: 'GetCouponRedemption',
    },
  })
  .post('/coupons-redemptions/:id/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CouponsRedemptionsModel.PostCouponRedemptionCancellationParams,
    headers: CouponsRedemptionsModel.PostCouponRedemptionCancellationHeaders,
    response: { 201: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Coupons'],
      summary: 'Cancel a coupon redemption',
      operationId: 'PostCouponRedemptionCancellation',
    },
  })
