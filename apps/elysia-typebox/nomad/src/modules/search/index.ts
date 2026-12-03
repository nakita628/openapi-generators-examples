import { Elysia, t } from 'elysia'
import {
  FuzzyMatchSchema,
  FuzzySearchRequestSchema,
  FuzzySearchResponseSchema,
  SearchRequestSchema,
  SearchResponseSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    FuzzyMatch: FuzzyMatchSchema,
    FuzzySearchRequest: FuzzySearchRequestSchema,
    FuzzySearchResponse: FuzzySearchResponseSchema,
    SearchRequest: SearchRequestSchema,
    SearchResponse: SearchResponseSchema,
  })
  .post('/search', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SearchModel.GetSearchQuery,
    headers: SearchModel.GetSearchHeaders,
    body: 'SearchRequest',
    response: { 200: 'SearchResponse', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['Search'], operationId: 'GetSearch', security: [{ 'X-Nomad-Token': [] }] },
  })
  .post('/search/fuzzy', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SearchModel.GetFuzzySearchQuery,
    headers: SearchModel.GetFuzzySearchHeaders,
    body: 'FuzzySearchRequest',
    response: {
      200: 'FuzzySearchResponse',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Search'],
      operationId: 'GetFuzzySearch',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
