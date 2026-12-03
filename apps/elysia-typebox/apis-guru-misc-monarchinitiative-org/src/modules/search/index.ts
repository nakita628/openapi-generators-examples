import { Elysia } from 'elysia'
import {
  AutocompleteResultSchema,
  AutocompleteResultsSchema,
  LayAutocompleteSchema,
  LayResultsSchema,
  SearchResultSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    AutocompleteResult: AutocompleteResultSchema,
    AutocompleteResults: AutocompleteResultsSchema,
    LayAutocomplete: LayAutocompleteSchema,
    LayResults: LayResultsSchema,
    SearchResult: SearchResultSchema,
  })
  .get('/search/entity/autocomplete/:term', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.get_autocompleteParams,
    query: SearchModel.get_autocompleteQuery,
    response: { 200: 'AutocompleteResults' },
    detail: {
      tags: ['search'],
      summary: 'Returns list of matching concepts or entities using lexical search',
      operationId: 'get_autocomplete',
    },
  })
  .get('/search/entity/hpo-pl/:term', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.get_search_hpo_entitiesParams,
    query: SearchModel.get_search_hpo_entitiesQuery,
    response: { 200: 'LayResults' },
    detail: {
      tags: ['search'],
      summary: 'Returns list of matching concepts or entities using lexical search',
      operationId: 'get_search_hpo_entities',
    },
  })
  .get('/search/entity/:term', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.get_search_entitiesParams,
    query: SearchModel.get_search_entitiesQuery,
    response: { 200: 'SearchResult' },
    detail: {
      tags: ['search'],
      summary: 'Returns list of matching concepts or entities using lexical search',
      operationId: 'get_search_entities',
    },
  })
