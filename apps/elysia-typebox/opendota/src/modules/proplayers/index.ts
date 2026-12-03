import { Elysia, t } from 'elysia'
import { ProplayersModel } from './model'

export const proplayers = new Elysia().get('/proPlayers', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['pro players'],
    summary: 'GET /proPlayers',
    description: 'Get list of pro players',
    operationId: 'get_pro_players',
  },
})
