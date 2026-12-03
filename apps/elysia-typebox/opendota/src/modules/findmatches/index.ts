import { Elysia, t } from 'elysia'
import { FindmatchesModel } from './model'

export const findmatches = new Elysia().get('/findMatches', ({ query }) => { throw new Error('Not implemented') }, {
  query: FindmatchesModel.get_find_matchesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['findMatches'],
    summary: 'GET /',
    description: 'Finds recent matches by heroes played',
    operationId: 'get_find_matches',
  },
})
