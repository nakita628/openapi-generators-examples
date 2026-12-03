import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Simple status check',
    operationId: 'ping',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: "Version check response, returns the api version prefix (e.g. 'v1')",
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
