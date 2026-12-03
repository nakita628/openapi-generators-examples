import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const attributeAssignSetJsonHandler = new Hono().post(
  '/attribute.assign.set.json',
  describeRoute({
    description: 'Assign attribute to the attribute set',
    operationId: 'AttributeAssignSet',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ assigned: Schema.optionalKey(Schema.String) }),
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
      Schema.Struct({
        id: Schema.String,
        group_id: Schema.optionalKey(Schema.String),
        attribute_set_id: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
