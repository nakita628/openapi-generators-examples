import { Elysia } from 'elysia'
import { ErrorModelSchema, GetCouponCollectionSchema } from '../../components/schemas'
import { CouponcollectionsModel } from './model'

export const couponcollections = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, GetCouponCollection: GetCouponCollectionSchema })
  .get('/couponCollections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CouponcollectionsModel.getCouponCollectionsQuery,
    response: {
      200: 'GetCouponCollection',
      400: CouponcollectionsModel.getCouponCollectionsResponse400,
      401: CouponcollectionsModel.getCouponCollectionsResponse401,
    },
    detail: {
      tags: ['Coupons'],
      summary: 'Get all your coupon collections',
      description:
        'Retrieve a paginated list of all coupon collections in your Brevo account. Results can be sorted by creation date, remaining coupons count, or expiration date, in ascending or descending order. Pagination defaults to 50 collections per page (maximum 100).',
      operationId: 'getCouponCollections',
    },
  })
  .post('/couponCollections', ({ body }) => { throw new Error('Not implemented') }, {
    body: CouponcollectionsModel.createCouponCollectionBody,
    response: {
      201: CouponcollectionsModel.createCouponCollectionResponse201,
      400: CouponcollectionsModel.createCouponCollectionResponse400,
      401: CouponcollectionsModel.createCouponCollectionResponse401,
    },
    detail: {
      tags: ['Coupons'],
      summary: 'Create а coupon collection',
      description:
        'Create a new coupon collection with a name and a default coupon value. You can optionally set an expiration date in RFC3339 format and configure alert thresholds to receive email notifications when remaining coupons or remaining days before expiration fall below a specified number. The collection ID is auto-generated as a UUID and returned in the response.',
      operationId: 'createCouponCollection',
    },
  })
  .get('/couponCollections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CouponcollectionsModel.getCouponCollectionParams,
    response: {
      200: 'GetCouponCollection',
      400: CouponcollectionsModel.getCouponCollectionResponse400,
      401: CouponcollectionsModel.getCouponCollectionResponse401,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Coupons'],
      summary: 'Get a coupon collection by id',
      description:
        'Retrieve the details of a single coupon collection by its UUID. The response includes the collection name, default coupon value, total and remaining coupon counts, and creation timestamp. Returns a `404` error if no collection matches the provided ID.',
      operationId: 'getCouponCollection',
    },
  })
  .patch('/couponCollections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CouponcollectionsModel.updateCouponCollectionParams,
    body: CouponcollectionsModel.updateCouponCollectionBody,
    response: {
      200: CouponcollectionsModel.updateCouponCollectionResponse200,
      400: CouponcollectionsModel.updateCouponCollectionResponse400,
      401: CouponcollectionsModel.updateCouponCollectionResponse401,
    },
    detail: {
      tags: ['Coupons'],
      summary: 'Update a coupon collection by id',
      description:
        'Update an existing coupon collection by its UUID. You can modify the default coupon value, set or remove the expiration date (pass `null` to remove), and configure or disable alert thresholds for remaining coupons or remaining days. Only the fields included in the request body are updated; omitted fields remain unchanged.',
      operationId: 'updateCouponCollection',
    },
  })
