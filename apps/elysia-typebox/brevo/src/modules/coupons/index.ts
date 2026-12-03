import { Elysia, t } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { CouponsModel } from './model'

export const coupons = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .post('/coupons', ({ body }) => { throw new Error('Not implemented') }, {
    body: CouponsModel.createCouponsBody,
    response: {
      204: t.Void(),
      400: CouponsModel.createCouponsResponse400,
      401: CouponsModel.createCouponsResponse401,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Coupons'],
      summary: 'Create coupons for a coupon collection',
      description:
        'Add coupons to an existing coupon collection. The `coupons` array must contain between 1 and 10,000 unique coupon code strings, all associated with the specified `collectionId`. Coupon creation is processed asynchronously and a `204` status is returned immediately upon acceptance. Returns a `404` error if the specified coupon collection does not exist.',
      operationId: 'createCoupons',
    },
  })
