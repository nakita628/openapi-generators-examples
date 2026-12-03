import { Elysia, t } from 'elysia'
import { StatsModel } from './model'

export const stats = new Elysia().get('/stats', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Stats'],
    summary: 'Global stats',
    description: 'Global stats',
    operationId: 'globalStats',
  },
})
