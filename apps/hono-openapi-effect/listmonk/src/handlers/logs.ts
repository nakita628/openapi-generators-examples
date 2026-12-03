import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const logsHandler = new Hono().get(
  '/logs',
  describeRoute({
    tags: ['Logs'],
    description: 'returns the log entries stored in the log buffer',
    operationId: 'getLogs',
    responses: {
      '200': {
        description: 'stored log entries',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.String)) }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
