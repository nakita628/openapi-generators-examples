import { Elysia } from 'elysia'
import { SearchJsonModel } from './model'

export const searchJson = new Elysia().get('/search.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: SearchJsonModel.searchQuery,
  response: { 200: SearchJsonModel.searchResponse200 },
  detail: { tags: ['Search'], summary: 'Search for a term', operationId: 'search' },
})
