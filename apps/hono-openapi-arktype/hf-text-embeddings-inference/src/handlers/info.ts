import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { InfoSchema } from '../components'

export const infoHandler = new Hono().get(
  '/info',
  describeRoute({
    tags: ['Text Embeddings Inference'],
    summary: 'Text Embeddings Inference endpoint info',
    operationId: 'get_model_info',
    responses: {
      '200': {
        description: 'Served model info',
        content: { 'application/json': { schema: resolver(InfoSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
