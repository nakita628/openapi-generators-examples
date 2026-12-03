import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const readyzHandler = new Hono().get(
  '/readyz',
  describeRoute({
    summary: 'Kubernetes readyz endpoint',
    description:
      'Kubernetes readiness probe. Checks the instance and waits out pending data operations to see when it can start accepting traffic. In a distributed deployment it returns 200 only once the node has caught up with the cluster consensus commit and its local shards are healthy; otherwise it returns 503. In a single-node deployment it always returns 200 once the API is up. Use it to decide when to route traffic to the instance.',
    operationId: 'readyz',
    tags: ['Service'],
    responses: {
      '200': {
        description: 'The instance is ready to accept traffic',
        content: {
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.String.annotate({ jsonSchemaExamples: ['all shards are ready'] }),
              ),
            ),
          },
        },
      },
      '503': {
        description: 'The instance is not ready to accept traffic yet',
        content: {
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.String.annotate({ jsonSchemaExamples: ['some shards are not ready'] }),
              ),
            ),
          },
        },
      },
      '4XX': { description: 'error' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
