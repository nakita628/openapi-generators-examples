import { Elysia, t } from 'elysia'
import { RankingsModel } from './model'

export const rankings = new Elysia().get('/rankings', ({ query }) => { throw new Error('Not implemented') }, {
  query: RankingsModel.get_rankingsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['rankings'],
    summary: 'GET /rankings',
    description: 'Top players by hero',
    operationId: 'get_rankings',
  },
})
