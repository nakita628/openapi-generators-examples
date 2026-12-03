import { Elysia } from 'elysia'
import { ErrorSchema, HealthSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ Error: ErrorSchema, Health: HealthSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Health', default: 'Error' },
    detail: {
      tags: ['Health'],
      summary: 'Return managed services health',
      description: 'Return managed services health',
      operationId: 'getHealth',
    },
  })
