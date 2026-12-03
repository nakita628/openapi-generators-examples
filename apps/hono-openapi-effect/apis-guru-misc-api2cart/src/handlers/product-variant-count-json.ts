import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const productVariantCountJsonHandler = new Hono().get(
  '/product.variant.count.json',
  describeRoute({
    description: 'Get count variants.',
    operationId: 'ProductVariantCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ variants_count: Schema.optionalKey(Schema.String) }),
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
      Schema.Struct({
        created_from: Schema.optionalKey(Schema.String),
        created_to: Schema.optionalKey(Schema.String),
        modified_from: Schema.optionalKey(Schema.String),
        modified_to: Schema.optionalKey(Schema.String),
        category_id: Schema.optionalKey(Schema.String),
        product_id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
