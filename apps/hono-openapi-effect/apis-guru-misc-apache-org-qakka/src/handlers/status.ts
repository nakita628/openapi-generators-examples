import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    description: '',
    operationId: 'status',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Status of webapp.',
    tags: ['status'],
  }),
  (c) => { throw new Error('Not implemented') },
)
