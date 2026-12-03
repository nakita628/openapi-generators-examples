import { Elysia, t } from 'elysia'
import { TopplayersModel } from './model'

export const topplayers = new Elysia().get('/topPlayers', ({ query }) => { throw new Error('Not implemented') }, {
  query: TopplayersModel.get_top_playersQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['top players'],
    summary: 'GET /topPlayers',
    description: 'Get list of highly ranked players',
    operationId: 'get_top_players',
  },
})
