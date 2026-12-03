import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    tags: ['App'],
    summary: 'Version',
    operationId: 'version_version_get',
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
