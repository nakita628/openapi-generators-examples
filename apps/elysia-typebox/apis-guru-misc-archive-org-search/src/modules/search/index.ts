import { Elysia } from 'elysia'
import {
  CursorSchema,
  ErrorSchema,
  FieldSchema,
  HitSchema,
  OrganicResultSchema,
  ScrapeResultSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    Cursor: CursorSchema,
    Error: ErrorSchema,
    Field: FieldSchema,
    Hit: HitSchema,
    OrganicResult: OrganicResultSchema,
    ScrapeResult: ScrapeResultSchema,
  })
  .get('/search/v1/fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchV1FieldsQuery,
    response: { 200: SearchModel.getSearchV1FieldsResponse200 },
    detail: {
      tags: [],
      description: 'Fields that can be requested',
      operationId: 'getSearchV1Fields',
    },
  })
  .get('/search/v1/organic', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchV1OrganicQuery,
    response: { 200: 'OrganicResult', default: 'Error' },
    detail: {
      tags: [],
      description: 'Return relevance-based results from search queries\n',
      operationId: 'getSearchV1Organic',
    },
  })
  .get('/search/v1/scrape', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchV1ScrapeQuery,
    response: { 200: 'ScrapeResult', default: 'Error' },
    detail: {
      tags: [],
      description: 'Scrape search results from Internet Archive, allowing a scrolling cursor\n',
      operationId: 'getSearchV1Scrape',
    },
  })
