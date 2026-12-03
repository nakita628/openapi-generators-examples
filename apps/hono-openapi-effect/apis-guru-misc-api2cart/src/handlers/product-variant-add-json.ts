import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProductVariantAddSchema } from '../components'

export const productVariantAddJsonHandler = new Hono().post(
  '/product.variant.add.json',
  describeRoute({
    description: 'Add variant to product.',
    operationId: 'ProductVariantAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ product_variant_id: Schema.optionalKey(Schema.String) }),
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
    tags: ['product'],
  }),
  validator('json', Schema.toStandardSchemaV1(ProductVariantAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
