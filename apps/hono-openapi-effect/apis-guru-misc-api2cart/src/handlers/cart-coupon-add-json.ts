import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CartCouponAddSchema } from '../components'

export const cartCouponAddJsonHandler = new Hono().post(
  '/cart.coupon.add.json',
  describeRoute({
    description: 'Create new coupon',
    operationId: 'CartCouponAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ coupon_id: Schema.optionalKey(Schema.String) }),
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
  validator('json', Schema.toStandardSchemaV1(CartCouponAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
