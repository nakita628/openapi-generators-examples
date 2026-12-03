import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const productChildItemFindJsonHandler = new Hono().get(
  '/product.child_item.find.json',
  describeRoute({
    description:
      'Search product child item (bundled item or configurable product variant) in store catalog.',
    operationId: 'ProductChildItemFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ children: Schema.optionalKey(Schema.Unknown) }),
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
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
