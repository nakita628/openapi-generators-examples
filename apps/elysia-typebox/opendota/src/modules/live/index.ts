import { Elysia, t } from 'elysia'
import { LiveModel } from './model'

export const live = new Elysia().get('/live', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['live'],
    summary: 'GET /live',
    description: 'Get top currently ongoing live games',
    operationId: 'get_live',
  },
})
