import { Elysia, t } from 'elysia'
import { SearchResponseSchema } from '../../components/schemas'
import { OpenaiModel } from './model'

export const openai = new Elysia()
  .model({ SearchResponse: SearchResponseSchema })
  .get('/openai/details', ({ query }) => { throw new Error('Not implemented') }, {
    query: OpenaiModel.detailsQuery,
    response: { 200: 'SearchResponse', 503: t.Void() },
    detail: {
      tags: [],
      summary: 'Return more details about a list of products.',
      operationId: 'details',
    },
  })
  .get('/openai/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: OpenaiModel.searchQuery,
    response: { 200: 'SearchResponse', 503: t.Void() },
    detail: { tags: [], summary: 'Search for products', operationId: 'search' },
  })
