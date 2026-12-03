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
  ServiceErrorSchema,
  ThemeSchema,
  ThemeColorSchema,
} from '../../components/schemas'
import { ListsModel } from './model'

export const lists = new Elysia()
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
    ServiceError: ServiceErrorSchema,
    Theme: ThemeSchema,
    ThemeColor: ThemeColorSchema,
  })
  .get('/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsModel.getListsQuery,
    response: {
      200: ListsModel.getListsResponse200,
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description: 'Returns an array of item lists with their first page of content resolved.',
      operationId: 'getLists',
    },
  })
  .get('/lists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListParams,
    query: ListsModel.getListQuery,
    response: {
      200: 'ItemList',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description: 'Returns a list of items under the specified item list',
      operationId: 'getList',
    },
  })
