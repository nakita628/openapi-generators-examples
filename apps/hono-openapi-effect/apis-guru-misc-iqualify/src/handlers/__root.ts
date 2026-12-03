import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Responds with all supported endpoints URLs for v2 version.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'Supported endpoints',
      },
    },
    summary: 'List supported endpoints URLs',
    tags: ['API info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
