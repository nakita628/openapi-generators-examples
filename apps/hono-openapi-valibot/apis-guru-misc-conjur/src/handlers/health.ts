import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description:
      'You can request health checks against any cluster node using the Conjur API.\nThese routes do not require authentication.\n\nThe health check attempts an internal HTTP or TCP connection to\neach Conjur Enterprise service. It also attempts a simple transaction against all internal databases.\n',
    operationId: 'health',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.object({})) } },
        description: 'The tests were successful',
      },
      '502': { description: 'The tests failed' },
    },
    summary: 'Health info about conjur',
    tags: ['status'],
  }),
  (c) => { throw new Error('Not implemented') },
)
