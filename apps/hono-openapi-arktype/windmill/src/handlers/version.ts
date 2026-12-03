import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    summary: 'get backend version',
    operationId: 'backendVersion',
    tags: ['settings'],
    responses: {
      '200': {
        description: 'git version of backend',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
