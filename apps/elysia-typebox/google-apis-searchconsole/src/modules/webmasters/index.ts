import { Elysia, t } from 'elysia'
import {
  ApiDataRowSchema,
  ApiDimensionFilterSchema,
  ApiDimensionFilterGroupSchema,
  SearchAnalyticsQueryRequestSchema,
  SearchAnalyticsQueryResponseSchema,
  SitemapsListResponseSchema,
  SitesListResponseSchema,
  WmxSiteSchema,
  WmxSitemapSchema,
  WmxSitemapContentSchema,
} from '../../components/schemas'
import { WebmastersModel } from './model'

export const webmasters = new Elysia()
  .model({
    ApiDataRow: ApiDataRowSchema,
    ApiDimensionFilter: ApiDimensionFilterSchema,
    ApiDimensionFilterGroup: ApiDimensionFilterGroupSchema,
    SearchAnalyticsQueryRequest: SearchAnalyticsQueryRequestSchema,
    SearchAnalyticsQueryResponse: SearchAnalyticsQueryResponseSchema,
    SitemapsListResponse: SitemapsListResponseSchema,
    SitesListResponse: SitesListResponseSchema,
    WmxSite: WmxSiteSchema,
    WmxSitemap: WmxSitemapSchema,
    WmxSitemapContent: WmxSitemapContentSchema,
  })
  .get('/webmasters/v3/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebmastersModel.webmastersSitesListQuery,
    response: { 200: 'SitesListResponse' },
    detail: {
      tags: ['sites'],
      description: " Lists the user's Search Console sites.",
      operationId: 'webmasters.sites.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters.readonly'],
        },
      ],
    },
  })
  .get('/webmasters/v3/sites/:siteUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebmastersModel.webmastersSitesGetParams,
    query: WebmastersModel.webmastersSitesGetQuery,
    response: { 200: 'WmxSite' },
    detail: {
      tags: ['sites'],
      description: ' Retrieves information about specific site.',
      operationId: 'webmasters.sites.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters.readonly'],
        },
      ],
    },
  })
  .put('/webmasters/v3/sites/:siteUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebmastersModel.webmastersSitesAddParams,
    query: WebmastersModel.webmastersSitesAddQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      description: " Adds a site to the set of the user's sites in Search Console.",
      operationId: 'webmasters.sites.add',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
    },
  })
  .delete('/webmasters/v3/sites/:siteUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebmastersModel.webmastersSitesDeleteParams,
    query: WebmastersModel.webmastersSitesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      description: " Removes a site from the set of the user's Search Console sites.",
      operationId: 'webmasters.sites.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
    },
  })
  .post('/webmasters/v3/sites/:siteUrl/searchAnalytics/query', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebmastersModel.webmastersSearchanalyticsQueryParams,
    query: WebmastersModel.webmastersSearchanalyticsQueryQuery,
    body: 'SearchAnalyticsQueryRequest',
    response: { 200: 'SearchAnalyticsQueryResponse' },
    detail: {
      tags: ['searchanalytics'],
      description:
        'Query your data with filters and parameters that you define. Returns zero or more rows grouped by the row keys that you define. You must define a date range of one or more days. When date is one of the group by values, any days without data are omitted from the result list. If you need to know which days have data, issue a broad date range query grouped by date for any metric, and see which day rows are returned.',
      operationId: 'webmasters.searchanalytics.query',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters.readonly'],
        },
      ],
    },
  })
  .get('/webmasters/v3/sites/:siteUrl/sitemaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebmastersModel.webmastersSitemapsListParams,
    query: WebmastersModel.webmastersSitemapsListQuery,
    response: { 200: 'SitemapsListResponse' },
    detail: {
      tags: ['sitemaps'],
      description:
        ' Lists the [sitemaps-entries](/webmaster-tools/v3/sitemaps) submitted for this site, or included in the sitemap index file (if `sitemapIndex` is specified in the request).',
      operationId: 'webmasters.sitemaps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters.readonly'],
        },
      ],
    },
  })
  .get('/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebmastersModel.webmastersSitemapsGetParams,
    query: WebmastersModel.webmastersSitemapsGetQuery,
    response: { 200: 'WmxSitemap' },
    detail: {
      tags: ['sitemaps'],
      description: 'Retrieves information about a specific sitemap.',
      operationId: 'webmasters.sitemaps.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters.readonly'],
        },
      ],
    },
  })
  .put('/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebmastersModel.webmastersSitemapsSubmitParams,
    query: WebmastersModel.webmastersSitemapsSubmitQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sitemaps'],
      description: 'Submits a sitemap for a site.',
      operationId: 'webmasters.sitemaps.submit',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
    },
  })
  .delete('/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebmastersModel.webmastersSitemapsDeleteParams,
    query: WebmastersModel.webmastersSitemapsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sitemaps'],
      description:
        'Deletes a sitemap from the Sitemaps report. Does not stop Google from crawling this sitemap or the URLs that were previously crawled in the deleted sitemap.',
      operationId: 'webmasters.sitemaps.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
    },
  })
