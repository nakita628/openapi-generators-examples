import { Elysia } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia().get('/search', ({ query }) => { throw new Error('Not implemented') }, {
  query: SearchModel.getSearchQuery,
  response: { 200: SearchModel.getSearchResponse200 },
  detail: {
    tags: ['rating'],
    summary: 'List all company ESG Ratings',
    operationId: 'getSearch',
    security: [{ api_key: [] }],
  },
})
