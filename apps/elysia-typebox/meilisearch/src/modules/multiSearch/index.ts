import { Elysia } from 'elysia'
import {
  BTreeMapSchema,
  CodeSchema,
  ComputedFacetsSchema,
  ErrorTypeSchema,
  FacetStatsSchema,
  FederatedFacetsSchema,
  FederatedSearchSchema,
  FederatedSearchResultSchema,
  FederationSchema,
  FederationOptionsSchema,
  HitsInfoSchema,
  HybridQuerySchema,
  IndexUidSchema,
  LocaleSchema,
  MatchingStrategySchema,
  MergeFacetsSchema,
  RankingScoreThresholdSchema,
  ResponseErrorSchema,
  SearchHitSchema,
  SearchQueryWithIndexSchema,
} from '../../components/schemas'
import { MultiSearchModel } from './model'

export const multiSearch = new Elysia()
  .model({
    BTreeMap: BTreeMapSchema,
    Code: CodeSchema,
    ComputedFacets: ComputedFacetsSchema,
    ErrorType: ErrorTypeSchema,
    FacetStats: FacetStatsSchema,
    FederatedFacets: FederatedFacetsSchema,
    FederatedSearch: FederatedSearchSchema,
    FederatedSearchResult: FederatedSearchResultSchema,
    Federation: FederationSchema,
    FederationOptions: FederationOptionsSchema,
    HitsInfo: HitsInfoSchema,
    HybridQuery: HybridQuerySchema,
    IndexUid: IndexUidSchema,
    Locale: LocaleSchema,
    MatchingStrategy: MatchingStrategySchema,
    MergeFacets: MergeFacetsSchema,
    RankingScoreThreshold: RankingScoreThresholdSchema,
    ResponseError: ResponseErrorSchema,
    SearchHit: SearchHitSchema,
    SearchQueryWithIndex: SearchQueryWithIndexSchema,
  })
  .post('/multi-search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FederatedSearch',
    response: { 200: 'FederatedSearchResult', 401: 'ResponseError' },
    detail: {
      tags: ['Multi-search'],
      summary: 'Perform a multi-search',
      description:
        'Bundle multiple search queries in a single API request. Use this endpoint to search through multiple indexes at once.',
      operationId: 'multi_search_with_post',
      security: [{ Bearer: ['search', '*'] }],
    },
  })
