import { Elysia, t } from 'elysia'
import {
  AllEntityTypeSchema,
  ApiErrorSchema,
  EntityIdWithTimeSchema,
  EntityTypeSchema,
  ErrorDetailSchema,
  PagedListResponseWithTimeSchema,
  SearchRequestSchema,
  SortByClauseSchema,
  TimeRangeSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    AllEntityType: AllEntityTypeSchema,
    ApiError: ApiErrorSchema,
    EntityIdWithTime: EntityIdWithTimeSchema,
    EntityType: EntityTypeSchema,
    ErrorDetail: ErrorDetailSchema,
    PagedListResponseWithTime: PagedListResponseWithTimeSchema,
    SearchRequest: SearchRequestSchema,
    SortByClause: SortByClauseSchema,
    TimeRange: TimeRangeSchema,
  })
  .post('/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchRequest',
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search entities',
      description:
        'Using search API you can search vRealize Network Insight entities by specifying entity type and filter expression.\nA filter expression is a predicate expression (similar to SQL where clause) used to define the search criteria.\nPlease refer to API Guide on details of how to construct filter expression. A successful search request will return a\nlist of entity ids that matches the search criteria.',
      operationId: 'searchEntities',
      security: [{ ApiKeyAuth: [] }],
    },
  })
