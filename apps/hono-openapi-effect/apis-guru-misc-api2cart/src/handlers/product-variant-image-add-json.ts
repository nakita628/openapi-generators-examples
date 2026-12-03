import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProductVariantImageAddSchema } from '../components'

export const productVariantImageAddJsonHandler = new Hono().post(
  '/product.variant.image.add.json',
  describeRoute({
    description: 'Add image to product',
    operationId: 'ProductVariantImageAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String),
                      image_path: Schema.optionalKey(Schema.String),
                    }),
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
  validator('json', Schema.toStandardSchemaV1(ProductVariantImageAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
