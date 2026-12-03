import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProductPriceAddSchema } from '../components'

export const productPriceAddJsonHandler = new Hono().post(
  '/product.price.add.json',
  describeRoute({
    description: 'Add some prices to the product.',
    operationId: 'ProductPriceAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ status: Schema.optionalKey(Schema.String) }),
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
  validator('json', Schema.toStandardSchemaV1(ProductPriceAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
