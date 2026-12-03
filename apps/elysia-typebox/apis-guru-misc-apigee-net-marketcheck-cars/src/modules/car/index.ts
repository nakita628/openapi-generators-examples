import { Elysia } from 'elysia'
import {
  BaseListingSchema,
  BuildSchema,
  CarSearchFacetsSchema,
  CarSearchRangeFacetsSchema,
  CarSearchStatsSchema,
  ErrorSchema,
  FacetItemSchema,
  ListingFinanceSchema,
  ListingLeaseSchema,
  ListingNestMediaSchema,
  NestDealerSchema,
  RangeFacetItemSchema,
  SearchResponseSchema,
  StatsItemSchema,
} from '../../components/schemas'
import { CarModel } from './model'

export const car = new Elysia()
  .model({
    BaseListing: BaseListingSchema,
    Build: BuildSchema,
    CarSearchFacets: CarSearchFacetsSchema,
    CarSearchRangeFacets: CarSearchRangeFacetsSchema,
    CarSearchStats: CarSearchStatsSchema,
    Error: ErrorSchema,
    FacetItem: FacetItemSchema,
    ListingFinance: ListingFinanceSchema,
    ListingLease: ListingLeaseSchema,
    ListingNestMedia: ListingNestMediaSchema,
    NestDealer: NestDealerSchema,
    RangeFacetItem: RangeFacetItemSchema,
    SearchResponse: SearchResponseSchema,
    StatsItem: StatsItemSchema,
  })
  .get('/car/dealer/inventory/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: CarModel.getCarDealerInventoryActiveQuery,
    response: { 200: 'SearchResponse', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Get dealers active inventory',
      description: 'Get dealers active inventory',
      operationId: 'getCarDealerInventoryActive',
    },
  })
  .get('/car/recall/:vin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CarModel.getRecallHistoryParams,
    query: CarModel.getRecallHistoryQuery,
    response: { 200: 'SearchResponse', default: 'Error' },
    detail: {
      tags: ['Recall Search'],
      summary: 'Recall info by vin',
      description: 'Get a particular recall information for a vin',
      operationId: 'getRecallHistory',
    },
  })
