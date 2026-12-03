import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ProductSchema } from '../components'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  describeRoute({
    description: 'Get variant info.',
    operationId: 'ProductVariantInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(ProductSchema),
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
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('id,name,description,price')),
        ),
        exclude: Schema.optionalKey(Schema.String),
        id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
