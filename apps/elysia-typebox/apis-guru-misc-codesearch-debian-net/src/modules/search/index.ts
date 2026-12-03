import { Elysia, t } from 'elysia'
import { SearchResultSchema } from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({ SearchResult: SearchResultSchema })
  .get('/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchQuery,
    response: { 200: SearchModel.searchResponse200, 403: t.Void() },
    detail: {
      tags: ['search'],
      summary: 'Searches through source code',
      description:
        'Performs a search through the full Debian Code Search corpus, blocking until all results are available (might take a few seconds depending on the search query).\n\nSearch results are ordered by their ranking (best results come first).',
      operationId: 'search',
      security: [{ api_key: [] }],
    },
  })
