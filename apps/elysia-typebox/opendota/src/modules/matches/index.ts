import { Elysia, t } from 'elysia'
import { MatchesModel } from './model'

export const matches = new Elysia().get('/matches/:match_id', ({ params }) => { throw new Error('Not implemented') }, {
  params: MatchesModel.get_matches_by_match_idParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['matches'],
    summary: 'GET /matches/{match_id}',
    description: 'Match data',
    operationId: 'get_matches_by_match_id',
  },
})
