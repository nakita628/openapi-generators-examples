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
import { SitesModel } from './model'

export const sites = new Elysia()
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
  .get('/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: SitesModel.webmastersSitesListQuery,
    response: { 200: 'SitesListResponse' },
    detail: {
      tags: ['sites'],
      description: "Lists the user's Search Console sites.",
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
  .get('/sites/:siteUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.webmastersSitesGetParams,
    query: SitesModel.webmastersSitesGetQuery,
    response: { 200: 'WmxSite' },
    detail: {
      tags: ['sites'],
      description: 'Retrieves information about specific site.',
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
  .put('/sites/:siteUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.webmastersSitesAddParams,
    query: SitesModel.webmastersSitesAddQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      description: "Adds a site to the set of the user's sites in Search Console.",
      operationId: 'webmasters.sites.add',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
    },
  })
  .delete('/sites/:siteUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.webmastersSitesDeleteParams,
    query: SitesModel.webmastersSitesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      description: "Removes a site from the set of the user's Search Console sites.",
      operationId: 'webmasters.sites.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
    },
  })
  .post('/sites/:siteUrl/searchAnalytics/query', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SitesModel.webmastersSearchanalyticsQueryParams,
    query: SitesModel.webmastersSearchanalyticsQueryQuery,
    body: 'SearchAnalyticsQueryRequest',
    response: { 200: 'SearchAnalyticsQueryResponse' },
    detail: {
      tags: ['searchanalytics'],
      description:
        'Query your data with filters and parameters that you define. Returns zero or more rows grouped by the row keys that you define. You must define a date range of one or more days.\n\nWhen date is one of the group by values, any days without data are omitted from the result list. If you need to know which days have data, issue a broad date range query grouped by date for any metric, and see which day rows are returned.',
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
  .get('/sites/:siteUrl/sitemaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.webmastersSitemapsListParams,
    query: SitesModel.webmastersSitemapsListQuery,
    response: { 200: 'SitemapsListResponse' },
    detail: {
      tags: ['sitemaps'],
      description:
        'Lists the sitemaps-entries submitted for this site, or included in the sitemap index file (if sitemapIndex is specified in the request).',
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
  .get('/sites/:siteUrl/sitemaps/:feedpath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.webmastersSitemapsGetParams,
    query: SitesModel.webmastersSitemapsGetQuery,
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
  .put('/sites/:siteUrl/sitemaps/:feedpath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.webmastersSitemapsSubmitParams,
    query: SitesModel.webmastersSitemapsSubmitQuery,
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
  .delete('/sites/:siteUrl/sitemaps/:feedpath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.webmastersSitemapsDeleteParams,
    query: SitesModel.webmastersSitemapsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sitemaps'],
      description: 'Deletes a sitemap from this site.',
      operationId: 'webmasters.sitemaps.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
    },
  })
