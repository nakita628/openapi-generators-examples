import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const cartCouponConditionAddJsonHandler = new Hono().post(
  '/cart.coupon.condition.add.json',
  describeRoute({
    description: 'Create new coupon condition',
    operationId: 'CartCouponConditionAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ status: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  return_message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        store_id: Schema.optionalKey(Schema.String),
        coupon_id: Schema.String,
        target: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('coupon_prerequisite')),
        ),
        entity: Schema.Literals(['order', 'order_shipping_address', 'product', 'customer']),
        key: Schema.Literals([
          'total',
          'subtotal',
          'shipping_total',
          'total_quantity',
          'total_weight',
          'country',
          'product_id',
          'variant_id',
          'category_id',
          'customer_id',
          'item_price',
          'item_total_price',
          'item_quantity',
        ]),
        operator: Schema.Literals(['==', '<', '<=', '>', '>=', 'ONE_OF']),
        value: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
