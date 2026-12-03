import { Elysia, t } from 'elysia'
import { ErrorResponseSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ ErrorResponse: ErrorResponseSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 503: 'ErrorResponse' },
    detail: {
      tags: ['Text Generation Inference'],
      summary: 'Health check method',
      operationId: 'health',
    },
  })
