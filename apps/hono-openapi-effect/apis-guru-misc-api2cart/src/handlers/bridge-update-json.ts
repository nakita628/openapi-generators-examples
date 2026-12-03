import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const bridgeUpdateJsonHandler = new Hono().post(
  '/bridge.update.json',
  describeRoute({
    description: 'Update bridge in the store.',
    operationId: 'BridgeUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ updated: Schema.optionalKey(Schema.Boolean) }),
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
    tags: ['bridge'],
  }),
  (c) => { throw new Error('Not implemented') },
)
