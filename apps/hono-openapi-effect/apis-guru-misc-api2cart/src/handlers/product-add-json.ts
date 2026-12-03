import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProductAddSchema } from '../components'

export const productAddJsonHandler = new Hono().post(
  '/product.add.json',
  describeRoute({
    description: 'Add new product to store.',
    operationId: 'ProductAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ product_id: Schema.optionalKey(Schema.String) }),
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
  validator('json', Schema.toStandardSchemaV1(ProductAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
