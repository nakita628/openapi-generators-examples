import { Elysia, t } from 'elysia'
import { PublicmatchesModel } from './model'

export const publicmatches = new Elysia().get('/publicMatches', ({ query }) => { throw new Error('Not implemented') }, {
  query: PublicmatchesModel.get_public_matchesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['public matches'],
    summary: 'GET /publicMatches',
    description: 'Get list of randomly sampled public matches',
    operationId: 'get_public_matches',
  },
})
