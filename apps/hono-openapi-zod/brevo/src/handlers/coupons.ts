import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      collectionId: z
        .uuidv4()
        .meta({
          description: 'The id of the coupon collection for which the coupons will be created',
          examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
        }),
      coupons: z
        .array(z.string().meta({ description: 'Name of the coupon', examples: ['Uf12AF'] }))
        .min(1)
        .max(10000)
        .refine((val) => new Set(val).size === val.length),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
