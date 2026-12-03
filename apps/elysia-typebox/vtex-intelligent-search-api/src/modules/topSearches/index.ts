import { Elysia } from 'elysia'
import { ErrorSchema, TopSearchesSchema } from '../../components/schemas'
import { TopSearchesModel } from './model'

export const topSearches = new Elysia()
  .model({ Error: ErrorSchema, TopSearches: TopSearchesSchema })
  .get('/top_searches', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopSearchesModel.getTop_searchesQuery,
    response: { 200: 'TopSearches', '5XX': 'Error' },
    detail: {
      tags: ['Autocomplete'],
      summary: 'Get list of the 10 most searched terms',
      description: 'Lists the 10 most searched terms.',
      operationId: 'getTop_searches',
    },
  })
