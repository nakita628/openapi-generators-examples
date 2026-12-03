import { Elysia, t } from 'elysia'
import {
  ContentSearchResultSchema,
  IndexedDataSchema,
  IndexedFieldSchema,
  PublicSearchResultsSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    ContentSearchResult: ContentSearchResultSchema,
    IndexedData: IndexedDataSchema,
    IndexedField: IndexedFieldSchema,
    PublicSearchResults: PublicSearchResultsSchema,
  })
  .get('/cms/site-search/2026-09/indexed-data/:contentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsSiteSearch202609IndexedDataContentIdGetByIdParams,
    query: CmsModel.getCmsSiteSearch202609IndexedDataContentIdGetByIdQuery,
    response: { 200: 'IndexedData', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get indexed properties',
      description:
        'Return all indexed data for an asset (e.g., page, blog post, HubDB table), specified by ID. This is useful when debugging why a particular asset is not returned from a custom search.',
      operationId: 'get-/cms/site-search/2026-09/indexed-data/{contentId}_getById',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/site-search/2026-09/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsSiteSearch202609SearchCmsSiteSearch202609SearchQuery,
    response: { 200: 'PublicSearchResults', default: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search your site',
      description:
        'Returns any website content matching the given search criteria for a given HubSpot account. Searches can be filtered by content type, domain, or URL path. Includes options for weighing results by recency and popularity, along with language support.',
      operationId: 'get-/cms/site-search/2026-09/search_/cms/site-search/2026-09/search',
      security: [{ oauth2: ['content'] }],
    },
  })
