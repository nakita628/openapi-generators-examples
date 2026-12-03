import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProductTaxAddSchema } from '../components'

export const productTaxAddJsonHandler = new Hono().post(
  '/product.tax.add.json',
  describeRoute({
    description: 'Add tax class and tax rate to store and assign to product.',
    operationId: 'ProductTaxAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ tax_class_id: Schema.optionalKey(Schema.String) }),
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
  validator('json', Schema.toStandardSchemaV1(ProductTaxAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
