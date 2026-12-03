import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    tags: ['App'],
    summary: 'Version',
    operationId: 'version_version_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
    security: [],
    description: '**Access:** Public — no authentication required.',
  }),
  (c) => { throw new Error('Not implemented') },
)
