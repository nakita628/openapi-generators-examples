import { Elysia, t } from 'elysia'
import { ParsedmatchesModel } from './model'

export const parsedmatches = new Elysia().get('/parsedMatches', ({ query }) => { throw new Error('Not implemented') }, {
  query: ParsedmatchesModel.get_parsed_matchesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['parsed matches'],
    summary: 'GET /parsedMatches',
    description: 'Get list of parsed match IDs',
    operationId: 'get_parsed_matches',
  },
})
