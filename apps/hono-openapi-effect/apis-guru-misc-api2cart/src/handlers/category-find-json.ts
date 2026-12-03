import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const categoryFindJsonHandler = new Hono().get(
  '/category.find.json',
  describeRoute({
    description: 'Search category in store. "Laptop" is specified here by default.',
    operationId: 'CategoryFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      category: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            description: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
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
    tags: ['category'],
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
        lang_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
