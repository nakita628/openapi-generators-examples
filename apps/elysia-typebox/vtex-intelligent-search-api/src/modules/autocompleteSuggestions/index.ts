import { Elysia } from 'elysia'
import { AutocompleteSearchSuggestionsSchema, ErrorSchema } from '../../components/schemas'
import { AutocompleteSuggestionsModel } from './model'

export const autocompleteSuggestions = new Elysia()
  .model({ AutocompleteSearchSuggestions: AutocompleteSearchSuggestionsSchema, Error: ErrorSchema })
  .get('/autocomplete_suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutocompleteSuggestionsModel.getAutocomplete_suggestionsQuery,
    response: { 200: 'AutocompleteSearchSuggestions', '5XX': 'Error' },
    detail: {
      tags: ['Autocomplete'],
      summary: 'Get list of suggested terms and attributes similar to the search term',
      description: 'Lists the suggested terms and attributes similar to the search term.',
      operationId: 'getAutocomplete_suggestions',
    },
  })
