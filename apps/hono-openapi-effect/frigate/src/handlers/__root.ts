import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['App'],
    summary: 'Is Healthy',
    operationId: 'is_healthy__get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
    security: [],
    description: '**Access:** Public — no authentication required.',
  }),
  (c) => { throw new Error('Not implemented') },
)
