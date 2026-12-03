import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const debugHandler = new Hono().get(
  '/debug',
  describeRoute({
    tags: ['debug'],
    summary: 'Print debugging information',
    description: 'Print debugging information',
    operationId: 'debug',
    responses: {
      '200': {
        description: 'Debugging information',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ version: Schema.optionalKey(Schema.String) }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
