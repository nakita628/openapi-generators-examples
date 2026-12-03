import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProductPriceUpdateSchema } from '../components'

export const productPriceUpdateJsonHandler = new Hono().put(
  '/product.price.update.json',
  describeRoute({
    description: 'Update some prices of the product.',
    operationId: 'ProductPriceUpdate',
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
  validator('json', Schema.toStandardSchemaV1(ProductPriceUpdateSchema)),
  (c) => { throw new Error('Not implemented') },
)
