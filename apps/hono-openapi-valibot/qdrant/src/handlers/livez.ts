import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const livezHandler = new Hono().get(
  '/livez',
  describeRoute({
    summary: 'Kubernetes livez endpoint',
    description:
      'Kubernetes liveness probe. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/healthz`. A failure indicates the process is unresponsive and should be restarted.',
    operationId: 'livez',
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
