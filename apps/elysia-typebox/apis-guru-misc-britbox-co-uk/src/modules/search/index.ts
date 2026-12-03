import { Elysia } from 'elysia'
import {
  ClassificationSummarySchema,
  ContinueWatchingListDataSchema,
  ContinueWatchingListDataExpansionSchema,
  ExclusionRuleSchema,
  ItemListSchema,
  ItemSummarySchema,
  ListDataSchema,
  OfferSchema,
  OfferRightsSchema,
  PaginationSchema,
  PaginationAuthSchema,
  PaginationOptionsSchema,
  PersonSchema,
  SearchResultsSchema,
  ServiceErrorSchema,
  ThemeSchema,
  ThemeColorSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    ClassificationSummary: ClassificationSummarySchema,
    ContinueWatchingListData: ContinueWatchingListDataSchema,
    ContinueWatchingListDataExpansion: ContinueWatchingListDataExpansionSchema,
    ExclusionRule: ExclusionRuleSchema,
    ItemList: ItemListSchema,
    ItemSummary: ItemSummarySchema,
    ListData: ListDataSchema,
    Offer: OfferSchema,
    OfferRights: OfferRightsSchema,
    Pagination: PaginationSchema,
    PaginationAuth: PaginationAuthSchema,
    PaginationOptions: PaginationOptionsSchema,
    Person: PersonSchema,
    SearchResults: SearchResultsSchema,
    ServiceError: ServiceErrorSchema,
    Theme: ThemeSchema,
    ThemeColor: ThemeColorSchema,
  })
  .get('/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchQuery,
    response: {
      200: 'SearchResults',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description: 'Search the catalog of items and people.',
      operationId: 'search',
    },
  })
