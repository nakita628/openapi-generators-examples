import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  describeRoute({
    description: 'Search product in store catalog. "Apple" is specified here by default.',
    operationId: 'ProductFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      product: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            description: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                            price: Schema.optionalKey(Schema.Number),
                          }),
                        ),
                      ),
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
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        find_value: Schema.String,
        find_where: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
        find_params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('whole_words')),
        ),
        find_what: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('product'))),
        lang_id: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
