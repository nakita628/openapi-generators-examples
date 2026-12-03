import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorResponseSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary: 'Health check method',
    operationId: 'health',
    responses: {
      '200': { description: 'Everything is working fine' },
      '503': {
        description: 'Text embeddings Inference is down',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { error: 'unhealthy', error_type: 'unhealthy' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
