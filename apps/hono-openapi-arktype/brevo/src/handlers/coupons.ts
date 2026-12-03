import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

export const couponsHandler = new Hono().post(
  '/coupons',
  describeRoute({
    operationId: 'createCoupons',
    responses: {
      '204': { content: {}, description: 'Coupons creation in progress' },
      '400': ErrorModelResponse,
      '401': ErrorModelResponse,
      '404': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Coupon collection not found',
      },
    },
    summary: 'Create coupons for a coupon collection',
    description:
      'Add coupons to an existing coupon collection. The `coupons` array must contain between 1 and 10,000 unique coupon code strings, all associated with the specified `collectionId`. Coupon creation is processed asynchronously and a `204` status is returned immediately upon acceptance. Returns a `404` error if the specified coupon collection does not exist.',
    tags: ['Coupons'],
  }),
  validator(
    'json',
    type({
      collectionId: type('string.uuid.v4').describe(
        'The id of the coupon collection for which the coupons will be created',
      ),
      coupons: type(type(type('string').describe('Name of the coupon')).array())
        .and(type('1 <= unknown[] <= 10000'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
