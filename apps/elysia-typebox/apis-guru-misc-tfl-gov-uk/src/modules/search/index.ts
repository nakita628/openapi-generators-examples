import { Elysia } from 'elysia'
import {
  TflApiPresentationEntitiesSearchMatchSchema,
  TflApiPresentationEntitiesSearchResponseSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    TflApiPresentationEntitiesSearchMatch: TflApiPresentationEntitiesSearchMatchSchema,
    TflApiPresentationEntitiesSearchResponse: TflApiPresentationEntitiesSearchResponseSchema,
  })
  .get('/Search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.Search_GetQuery,
    response: { 200: 'TflApiPresentationEntitiesSearchResponse' },
    detail: {
      tags: ['Search'],
      summary:
        'Search the site for occurrences of the query string. The maximum number of results returned is equal to the maximum page size\r\n            of 100. To return subsequent pages, use the paginated overload.',
      operationId: 'Search_Get',
    },
  })
  .get('/Search/BusSchedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.Search_BusSchedulesQuery,
    response: { 200: 'TflApiPresentationEntitiesSearchResponse' },
    detail: {
      tags: ['Search'],
      summary: 'Searches the bus schedules folder on S3 for a given bus number.',
      operationId: 'Search_BusSchedules',
    },
  })
  .get('/Search/Meta/Categories', () => { throw new Error('Not implemented') }, {
    response: { 200: SearchModel.Search_MetaCategoriesResponse200 },
    detail: {
      tags: ['Search'],
      summary: 'Gets the available search categories.',
      operationId: 'Search_MetaCategories',
    },
  })
  .get('/Search/Meta/SearchProviders', () => { throw new Error('Not implemented') }, {
    response: { 200: SearchModel.Search_MetaSearchProvidersResponse200 },
    detail: {
      tags: ['Search'],
      summary: 'Gets the available searchProvider names.',
      operationId: 'Search_MetaSearchProviders',
    },
  })
  .get('/Search/Meta/Sorts', () => { throw new Error('Not implemented') }, {
    response: { 200: SearchModel.Search_MetaSortsResponse200 },
    detail: {
      tags: ['Search'],
      summary: 'Gets the available sorting options.',
      operationId: 'Search_MetaSorts',
    },
  })
