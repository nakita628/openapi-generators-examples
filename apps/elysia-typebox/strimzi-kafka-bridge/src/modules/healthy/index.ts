import { Elysia, t } from 'elysia'
import { HealthyModel } from './model'

export const healthy = new Elysia().get('/healthy', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description:
      'Check if the bridge is running. This does not necessarily imply that it is ready to accept requests.',
    operationId: 'healthy',
  },
})
