import { Elysia, t } from 'elysia'
import { ErrorResponseSchema, ErrorTypeSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ ErrorResponse: ErrorResponseSchema, ErrorType: ErrorTypeSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 503: 'ErrorResponse' },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary: 'Health check method',
      operationId: 'health',
    },
  })
