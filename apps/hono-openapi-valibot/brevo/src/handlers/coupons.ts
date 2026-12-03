import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('The id of the coupon collection for which the coupons will be created'),
        v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
      ),
      coupons: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Name of the coupon'),
            v.metadata({ examples: ['Uf12AF'] }),
          ),
        ),
        v.minLength(1),
        v.maxLength(10000),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
