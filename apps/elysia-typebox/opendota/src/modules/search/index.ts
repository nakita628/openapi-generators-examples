import { Elysia, t } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia().get('/search', ({ query }) => { throw new Error('Not implemented') }, {
  query: SearchModel.get_searchQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['search'],
    summary: 'GET /search',
    description: 'Search players by personaname.',
    operationId: 'get_search',
  },
})
