import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const heartbeatHandler = new Hono().get(
  '/__heartbeat__',
  describeRoute({
    operationId: '__heartbeat__',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
            ),
          },
        },
        description: 'Server is working properly.',
      },
      '503': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
            ),
          },
        },
        description: 'One or more subsystems failing.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
