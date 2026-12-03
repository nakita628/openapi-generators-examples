import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const attributeDeleteJsonHandler = new Hono().delete(
  '/attribute.delete.json',
  describeRoute({
    description: 'Delete attribute from store',
    operationId: 'AttributeDelete',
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
    tags: ['attribute'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ store_id: Schema.optionalKey(Schema.String), id: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
