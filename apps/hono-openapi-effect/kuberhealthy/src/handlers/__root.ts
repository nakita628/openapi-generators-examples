import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    summary: 'HTML status page',
    responses: {
      '200': {
        description: 'Status page',
        content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
