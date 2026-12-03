import { Elysia } from 'elysia'
import { ErrorSchema, SearchSuggestionsSchema } from '../../components/schemas'
import { SearchSuggestionsModel } from './model'

export const searchSuggestions = new Elysia()
  .model({ Error: ErrorSchema, SearchSuggestions: SearchSuggestionsSchema })
  .get('/search_suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchSuggestionsModel.getSearch_suggestionsQuery,
    response: { 200: 'SearchSuggestions', '5XX': 'Error' },
    detail: {
      tags: ['Product List Page'],
      summary: 'Get list of suggested terms similar to the search term',
      description: 'Lists suggested terms similar to the search term.',
      operationId: 'getSearch_suggestions',
    },
  })
