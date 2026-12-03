import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(Type.Object({ status: Type.Optional(Type.Boolean()) })),
                  return_code: Type.Optional(Type.Integer()),
                  return_message: Type.Optional(Type.String()),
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
    toStandardSchemaV1(
      Type.Object({
        store_id: Type.Optional(Type.String()),
        coupon_id: Type.String(),
        target: Type.Optional(Type.String({ default: 'coupon_prerequisite' })),
        entity: Type.Union([
          Type.Literal('order'),
          Type.Literal('order_shipping_address'),
          Type.Literal('product'),
          Type.Literal('customer'),
        ]),
        key: Type.Union([
          Type.Literal('total'),
          Type.Literal('subtotal'),
          Type.Literal('shipping_total'),
          Type.Literal('total_quantity'),
          Type.Literal('total_weight'),
          Type.Literal('country'),
          Type.Literal('product_id'),
          Type.Literal('variant_id'),
          Type.Literal('category_id'),
          Type.Literal('customer_id'),
          Type.Literal('item_price'),
          Type.Literal('item_total_price'),
          Type.Literal('item_quantity'),
        ]),
        operator: Type.Union([
          Type.Literal('=='),
          Type.Literal('<'),
          Type.Literal('<='),
          Type.Literal('>'),
          Type.Literal('>='),
          Type.Literal('ONE_OF'),
        ]),
        value: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
