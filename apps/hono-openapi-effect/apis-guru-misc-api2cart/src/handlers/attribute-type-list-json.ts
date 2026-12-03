import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const attributeTypeListJsonHandler = new Hono().get(
  '/attribute.type.list.json',
  describeRoute({
    description: 'Get list of supported attributes types',
    operationId: 'AttributeTypeList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      attribute_type: Schema.optionalKey(Schema.Array(Schema.String)),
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
    tags: ['attribute'],
  }),
  (c) => { throw new Error('Not implemented') },
)
