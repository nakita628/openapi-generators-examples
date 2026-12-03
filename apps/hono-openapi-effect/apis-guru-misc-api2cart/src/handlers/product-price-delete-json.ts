import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const productPriceDeleteJsonHandler = new Hono().delete(
  '/product.price.delete.json',
  describeRoute({
    description: 'Delete some prices of the product',
    operationId: 'ProductPriceDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ deleted: Schema.optionalKey(Schema.String) }),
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
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ product_id: Schema.String, group_prices: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
