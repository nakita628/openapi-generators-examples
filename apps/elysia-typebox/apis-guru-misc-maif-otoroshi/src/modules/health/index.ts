import { Elysia, t } from 'elysia'
import { OtoroshiHealthSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ OtoroshiHealth: OtoroshiHealthSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OtoroshiHealth', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['health'],
      summary: 'Return current Otoroshi health',
      description: 'Import the full state of Otoroshi as a file',
      operationId: 'health',
    },
  })
