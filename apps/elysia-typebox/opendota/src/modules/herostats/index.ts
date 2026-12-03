import { Elysia, t } from 'elysia'
import { HerostatsModel } from './model'

export const herostats = new Elysia().get('/heroStats', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['hero stats'],
    summary: 'GET /heroStats',
    description: 'Get stats about hero performance in recent matches',
    operationId: 'get_hero_stats',
  },
})
