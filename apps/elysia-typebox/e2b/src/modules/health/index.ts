import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: 'Error', 429: 'Error', 503: t.Void() },
    detail: {
      tags: [],
      summary: 'Health check',
      description: 'Health check',
      operationId: 'getHealth',
    },
  })
