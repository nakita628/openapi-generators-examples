import { Elysia, t } from 'elysia'
import { PromatchesModel } from './model'

export const promatches = new Elysia().get('/proMatches', ({ query }) => { throw new Error('Not implemented') }, {
  query: PromatchesModel.get_pro_matchesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['pro matches'],
    summary: 'GET /proMatches',
    description: 'Get list of pro matches',
    operationId: 'get_pro_matches',
  },
})
