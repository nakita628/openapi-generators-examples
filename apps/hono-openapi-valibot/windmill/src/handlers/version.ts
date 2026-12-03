import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    summary: 'get backend version',
    operationId: 'backendVersion',
    tags: ['settings'],
    responses: {
      '200': {
        description: 'git version of backend',
        content: { 'text/plain': { schema: resolver(v.string()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
