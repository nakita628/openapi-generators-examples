import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const healthzHandler = new Hono().get(
  '/healthz',
  describeRoute({
    summary: 'Kubernetes healthz endpoint',
    description:
      'Liveness-style health check. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/livez`. Use it only to detect whether the process is up and responsive.',
    operationId: 'healthz',
    tags: ['Service'],
    responses: {
      '200': {
        description: 'Healthz response',
        content: {
          'text/plain': {
            schema: resolver(
              v.pipe(v.string(), v.metadata({ examples: ['healthz check passed'] })),
            ),
          },
        },
      },
      '4XX': { description: 'error' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
