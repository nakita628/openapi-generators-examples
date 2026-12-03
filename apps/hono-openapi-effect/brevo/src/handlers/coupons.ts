import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        collectionId: Schema.String.check(Schema.isUUID(4)).annotate({
          description: 'The id of the coupon collection for which the coupons will be created',
          jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
        }),
        coupons: Schema.Array(
          Schema.String.annotate({
            description: 'Name of the coupon',
            jsonSchemaExamples: ['Uf12AF'],
          }),
        ).check(Schema.isMinLength(1), Schema.isMaxLength(10000), Schema.isUnique()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
