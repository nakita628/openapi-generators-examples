import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const liveHandler = new Hono().get(
  '/live',
  describeRoute({
    operationId: 'get_live',
    summary: 'GET /live',
    description: 'Get top currently ongoing live games',
    tags: ['live'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
