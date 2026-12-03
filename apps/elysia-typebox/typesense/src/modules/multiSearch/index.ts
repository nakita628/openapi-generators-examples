import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  DropTokensModeSchema,
  FacetCountsSchema,
  MultiSearchCollectionParametersSchema,
  MultiSearchParametersSchema,
  MultiSearchResultSchema,
  MultiSearchResultItemSchema,
  MultiSearchSearchesParameterSchema,
  SearchGroupedHitSchema,
  SearchHighlightSchema,
  SearchRequestParamsSchema,
  SearchResultSchema,
  SearchResultConversationSchema,
  SearchResultHitSchema,
} from '../../components/schemas'
import { MultiSearchModel } from './model'

export const multiSearch = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    DropTokensMode: DropTokensModeSchema,
    FacetCounts: FacetCountsSchema,
    MultiSearchCollectionParameters: MultiSearchCollectionParametersSchema,
    MultiSearchParameters: MultiSearchParametersSchema,
    MultiSearchResult: MultiSearchResultSchema,
    MultiSearchResultItem: MultiSearchResultItemSchema,
    MultiSearchSearchesParameter: MultiSearchSearchesParameterSchema,
    SearchGroupedHit: SearchGroupedHitSchema,
    SearchHighlight: SearchHighlightSchema,
    SearchRequestParams: SearchRequestParamsSchema,
    SearchResult: SearchResultSchema,
    SearchResultConversation: SearchResultConversationSchema,
    SearchResultHit: SearchResultHitSchema,
  })
  .post('/multi_search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MultiSearchModel.multiSearchQuery,
    body: 'MultiSearchSearchesParameter',
    response: { 200: 'MultiSearchResult', 400: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'send multiple search requests in a single HTTP request',
      description:
        'This is especially useful to avoid round-trip network latencies incurred otherwise if each of these requests are sent in separate HTTP requests. You can also use this feature to do a federated search across multiple collections in a single HTTP request.',
      operationId: 'multiSearch',
    },
  })
