import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CartConfigUpdateSchema } from '../components'

export const cartConfigUpdateJsonHandler = new Hono().put(
  '/cart.config.update.json',
  describeRoute({
    deprecated: true,
    description: 'Use this API method to update custom data in client database.',
    operationId: 'CartConfigUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(Schema.Struct({})),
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
    tags: ['cart'],
  }),
  validator('json', Schema.toStandardSchemaV1(CartConfigUpdateSchema)),
  (c) => { throw new Error('Not implemented') },
)
