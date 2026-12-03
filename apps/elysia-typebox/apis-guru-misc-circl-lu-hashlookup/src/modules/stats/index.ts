import { Elysia, t } from 'elysia'
import { StatsModel } from './model'

export const stats = new Elysia().get('/stats/top', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['default'],
    description: 'Return the top 100 of most queried values.',
    operationId: 'get_stattop',
  },
})
