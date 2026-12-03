import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProductVariantPriceUpdateSchema } from '../components'

export const productVariantPriceUpdateJsonHandler = new Hono().put(
  '/product.variant.price.update.json',
  describeRoute({
    description: 'Update some prices of the product variant.',
    operationId: 'ProductVariantPriceUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
  validator('json', Schema.toStandardSchemaV1(ProductVariantPriceUpdateSchema)),
  (c) => { throw new Error('Not implemented') },
)
