import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'get_health',
    summary: 'GET /health',
    description: 'Get service health data',
    tags: ['health'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
