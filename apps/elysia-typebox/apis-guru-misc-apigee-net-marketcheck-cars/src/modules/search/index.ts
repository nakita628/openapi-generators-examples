import { Elysia } from 'elysia'
import {
  BaseListingSchema,
  BuildSchema,
  CarListingRankSchema,
  CarLocationSchema,
  CarRankCriteriaSchema,
  CarRankRequestSchema,
  CarRankResponseSchema,
  CarSearchFacetsSchema,
  CarSearchRangeFacetsSchema,
  CarSearchStatsSchema,
  ErrorSchema,
  FacetItemSchema,
  HeavyEquipmentsBaseListingSchema,
  HeavyEquipmentsBuildSchema,
  HeavyEquipmentsSearchFacetsSchema,
  HeavyEquipmentsSearchRangeFacetsSchema,
  HeavyEquipmentsSearchResponseSchema,
  HeavyEquipmentsSearchStatsSchema,
  ListingSchema,
  ListingFinanceSchema,
  ListingLeaseSchema,
  ListingNestExtraAttributesSchema,
  ListingNestMediaSchema,
  MotorcycleBaseListingSchema,
  MotorcycleBuildSchema,
  MotorcycleSearchFacetsSchema,
  MotorcycleSearchRangeFacetsSchema,
  MotorcycleSearchResponseSchema,
  MotorcycleSearchStatsSchema,
  NestDealerSchema,
  RVBaseListingSchema,
  RVBuildSchema,
  RVSearchFacetsSchema,
  RVSearchResponseSchema,
  RangeFacetItemSchema,
  SearchAutoCompleteResponseSchema,
  SearchResponseSchema,
  StatsItemSchema,
  UKBaseListingSchema,
  UKCarSearchFacetsSchema,
  UKRVBaseListingSchema,
  UKRVBuildSchema,
  UKRVSearchFacetsSchema,
  UKRVSearchRangeFacetsSchema,
  UKRVSearchResponseSchema,
  UKSearchResponseSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    BaseListing: BaseListingSchema,
    Build: BuildSchema,
    CarListingRank: CarListingRankSchema,
    CarLocation: CarLocationSchema,
    CarRankCriteria: CarRankCriteriaSchema,
    CarRankRequest: CarRankRequestSchema,
    CarRankResponse: CarRankResponseSchema,
    CarSearchFacets: CarSearchFacetsSchema,
    CarSearchRangeFacets: CarSearchRangeFacetsSchema,
    CarSearchStats: CarSearchStatsSchema,
    Error: ErrorSchema,
    FacetItem: FacetItemSchema,
    HeavyEquipmentsBaseListing: HeavyEquipmentsBaseListingSchema,
    HeavyEquipmentsBuild: HeavyEquipmentsBuildSchema,
    HeavyEquipmentsSearchFacets: HeavyEquipmentsSearchFacetsSchema,
    HeavyEquipmentsSearchRangeFacets: HeavyEquipmentsSearchRangeFacetsSchema,
    HeavyEquipmentsSearchResponse: HeavyEquipmentsSearchResponseSchema,
    HeavyEquipmentsSearchStats: HeavyEquipmentsSearchStatsSchema,
    Listing: ListingSchema,
    ListingFinance: ListingFinanceSchema,
    ListingLease: ListingLeaseSchema,
    ListingNestExtraAttributes: ListingNestExtraAttributesSchema,
    ListingNestMedia: ListingNestMediaSchema,
    MotorcycleBaseListing: MotorcycleBaseListingSchema,
    MotorcycleBuild: MotorcycleBuildSchema,
    MotorcycleSearchFacets: MotorcycleSearchFacetsSchema,
    MotorcycleSearchRangeFacets: MotorcycleSearchRangeFacetsSchema,
    MotorcycleSearchResponse: MotorcycleSearchResponseSchema,
    MotorcycleSearchStats: MotorcycleSearchStatsSchema,
    NestDealer: NestDealerSchema,
    RVBaseListing: RVBaseListingSchema,
    RVBuild: RVBuildSchema,
    RVSearchFacets: RVSearchFacetsSchema,
    RVSearchResponse: RVSearchResponseSchema,
    RangeFacetItem: RangeFacetItemSchema,
    SearchAutoCompleteResponse: SearchAutoCompleteResponseSchema,
    SearchResponse: SearchResponseSchema,
    StatsItem: StatsItemSchema,
    UKBaseListing: UKBaseListingSchema,
    UKCarSearchFacets: UKCarSearchFacetsSchema,
    UKRVBaseListing: UKRVBaseListingSchema,
    UKRVBuild: UKRVBuildSchema,
    UKRVSearchFacets: UKRVSearchFacetsSchema,
    UKRVSearchRangeFacets: UKRVSearchRangeFacetsSchema,
    UKRVSearchResponse: UKRVSearchResponseSchema,
    UKSearchResponse: UKSearchResponseSchema,
  })
  .get('/search/car/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchCarActiveQuery,
    response: { 200: 'SearchResponse', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Gets active car listings for the given search criteria',
      description:
        'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active cars from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      operationId: 'getSearchCarActive',
    },
  })
  .post('/search/car/active/rank', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchAndRankCarQuery,
    body: 'CarRankRequest',
    response: { 200: 'CarRankResponse', default: 'Error' },
    detail: {
      tags: ['Rank Car Listings'],
      summary: 'Compute relative rank for car listings.',
      description:
        'Computer rank for car listings based on inputs provided.Weights for ranking parameters can also be provided.',
      operationId: 'searchAndRankCar',
    },
  })
  .post('/search/car/active/rank/listings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SearchModel.rankCarQuery,
    body: 'CarRankRequest',
    response: { 200: 'CarRankResponse', default: 'Error' },
    detail: {
      tags: ['Rank Car Listings'],
      summary: 'Compute relative rank for car listings.',
      description:
        'Computer rank for car listings based on inputs provided.Weights for ranking parameters can also be provided.',
      operationId: 'rankCar',
    },
  })
  .get('/search/car/auction/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchCarAuctionActiveQuery,
    response: { 200: 'SearchResponse', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Gets active auction car listings for the given search criteria',
      description:
        'This API produces a list of currently active auction cars from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      operationId: 'getSearchCarAuctionActive',
    },
  })
  .get('/search/car/auto-complete', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.autoCompleteQuery,
    response: { 200: 'SearchAutoCompleteResponse', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'API for auto-completion of inputs',
      description: 'Auto-complete the inputs of your end users',
      operationId: 'autoComplete',
    },
  })
  .get('/search/car/fsbo/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchCarFsboActiveQuery,
    response: { 200: 'SearchResponse', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Gets active private party car listings for the given search criteria',
      description:
        'This API produces a list of currently active FSBO cars from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      operationId: 'getSearchCarFsboActive',
    },
  })
  .get('/search/car/incentive/oem', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.oemSearchQuery,
    response: { 200: 'SearchResponse', default: 'Error' },
    detail: {
      tags: ['OEM Incentive Search'],
      summary: 'Gets oem incentive listings for the given search criteria',
      description:
        'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active oem incentive from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      operationId: 'oemSearch',
    },
  })
  .get('/search/car/recents', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchCarRecentsQuery,
    response: { 200: 'SearchResponse', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Gets Recent car listings for the given search criteria',
      description:
        'This API produces a list of recently active (past 90 days) cars from the market for the given search criteria',
      operationId: 'getSearchCarRecents',
    },
  })
  .get('/search/car/uk/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchQuery,
    response: { 200: 'UKSearchResponse', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Gets active car listings in UK for the given search criteria',
      description: 'Search cars for sale in UK',
      operationId: 'search',
    },
  })
  .get('/search/car/uk/recents', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchCarUkRecentsQuery,
    response: { 200: 'UKSearchResponse', default: 'Error' },
    detail: {
      tags: ['Car Search'],
      summary: 'Gets Recent UK car listings for the given search criteria',
      description:
        'This API produces a list of recently active (past 90 days) cars from the market for the given search criteria',
      operationId: 'getSearchCarUkRecents',
    },
  })
  .get('/search/heavy-equipment/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchHeavyEquipmentActiveQuery,
    response: { 200: 'HeavyEquipmentsSearchResponse', default: 'Error' },
    detail: {
      tags: ['Heavy Equipment Search'],
      summary: 'Gets active heavy equipment listings for the given search criteria',
      description:
        'This endpoint provides search on heavy equipment inventory. This API produces a list of currently active heavy equipments from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search heavy equipments around a given geo-point within a given radius \n2. Search heavy equipments for a specific year / make / model or combination of these \n3. Search heavy equipments matching multiple year, make, model combinatins in the same search request\n4. Filter results by most heavy equipment specification attributes\n5. Filter heavy equipments within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search heavy equipments for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      operationId: 'getSearchHeavyEquipmentActive',
    },
  })
  .get('/search/heavy-equipment/auto-complete', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchHeavyEquipmentAutoCompleteQuery,
    response: { 200: 'SearchAutoCompleteResponse', default: 'Error' },
    detail: {
      tags: ['Heavy Equipment Search'],
      summary: 'API for auto-completion of inputs',
      description: 'Auto-complete the inputs of your end users',
      operationId: 'getSearchHeavyEquipmentAutoComplete',
    },
  })
  .get('/search/motorcycle/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchMotorcycleActiveQuery,
    response: { 200: 'MotorcycleSearchResponse', default: 'Error' },
    detail: {
      tags: ['Motorcycle Search'],
      summary: 'Gets active motorcycle listings for the given search criteria',
      description:
        'This endpoint provides search on motorcycle inventory. This API produces a list of currently active motorcycles from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search motorcycles around a given geo-point within a given radius \n2. Search motorcycles for a specific year / make / model or combination of these \n3. Search motorcycles matching multiple year, make, model combinatins in the same search request\n4. Filter results by most motorcycle specification attributes\n5. Search for similar motorcycles by VIN or Taxonomy VIN \n6. Filter motorcycles within a given price / miles range\n7. Specify a sort order for the results on price / miles / listed date \n8. Search motorcycles for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles for your search',
      operationId: 'getSearchMotorcycleActive',
    },
  })
  .get('/search/motorcycle/auto-complete', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchMotorcycleAutoCompleteQuery,
    response: { 200: 'SearchAutoCompleteResponse', default: 'Error' },
    detail: {
      tags: ['Motorcycle Search'],
      summary: 'API for auto-completion of inputs',
      description: 'Auto-complete the inputs of your end users',
      operationId: 'getSearchMotorcycleAutoComplete',
    },
  })
  .get('/search/rv/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchRvActiveQuery,
    response: { 200: 'RVSearchResponse', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'Gets active RV listings for the given search criteria',
      description:
        'This endpoint provides search on RV inventory. This API produces a list of currently active RV from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search RV around a given geo-point within a given radius \n2. Search RV for a specific year / make / model or combination of these \n3. Search RV matching multiple year, make, model combinatins in the same search request\n4. Filter results by most RV specification attributes\n5. Filter RV within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search RV for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      operationId: 'getSearchRvActive',
    },
  })
  .get('/search/rv/auto-complete', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchRvAutoCompleteQuery,
    response: { 200: 'SearchAutoCompleteResponse', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'API for auto-completion of inputs',
      description: 'Auto-complete the inputs of your end users',
      operationId: 'getSearchRvAutoComplete',
    },
  })
  .get('/search/rv/uk/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchRvUkActiveQuery,
    response: { 200: 'UKRVSearchResponse', default: 'Error' },
    detail: {
      tags: ['RV Search'],
      summary: 'Gets active RV listings for the given search criteria',
      description:
        'This endpoint provides search on RV inventory. This API produces a list of currently active RV from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search RV around a given geo-point within a given radius \n2. Search RV for a specific year / make / model or combination of these \n3. Search RV matching multiple year, make, model combinatins in the same search request\n4. Filter results by most RV specification attributes\n5. Filter RV within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search RV for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      operationId: 'getSearchRvUkActive',
    },
  })
