import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SearchAnalyticsQueryRequestSchema,
  SearchAnalyticsQueryResponseSchema,
  SitemapsListResponseSchema,
  SitesListResponseSchema,
  WmxSiteSchema,
  WmxSitemapSchema,
} from '../components'

export const webmastersHandler = new Hono()
  .get(
    '/webmasters/v3/sites',
    describeRoute({
      description: " Lists the user's Search Console sites.",
      operationId: 'webmasters.sites.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SitesListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['sites'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webmasters/v3/sites/:siteUrl',
    describeRoute({
      description: ' Retrieves information about specific site.',
      operationId: 'webmasters.sites.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WmxSiteSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['sites'],
    }),
    validator('param', v.object({ siteUrl: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webmasters/v3/sites/:siteUrl',
    describeRoute({
      description: " Adds a site to the set of the user's sites in Search Console.",
      operationId: 'webmasters.sites.add',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
      tags: ['sites'],
    }),
    validator('param', v.object({ siteUrl: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webmasters/v3/sites/:siteUrl',
    describeRoute({
      description: " Removes a site from the set of the user's Search Console sites.",
      operationId: 'webmasters.sites.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
      tags: ['sites'],
    }),
    validator('param', v.object({ siteUrl: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webmasters/v3/sites/:siteUrl/searchAnalytics/query',
    describeRoute({
      description:
        'Query your data with filters and parameters that you define. Returns zero or more rows grouped by the row keys that you define. You must define a date range of one or more days. When date is one of the group by values, any days without data are omitted from the result list. If you need to know which days have data, issue a broad date range query grouped by date for any metric, and see which day rows are returned.',
      operationId: 'webmasters.searchanalytics.query',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchAnalyticsQueryResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['searchanalytics'],
    }),
    validator('param', v.object({ siteUrl: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SearchAnalyticsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webmasters/v3/sites/:siteUrl/sitemaps',
    describeRoute({
      description:
        ' Lists the [sitemaps-entries](/webmaster-tools/v3/sitemaps) submitted for this site, or included in the sitemap index file (if `sitemapIndex` is specified in the request).',
      operationId: 'webmasters.sitemaps.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SitemapsListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['sitemaps'],
    }),
    validator('param', v.object({ siteUrl: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          sitemapIndex: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath',
    describeRoute({
      description: 'Retrieves information about a specific sitemap.',
      operationId: 'webmasters.sitemaps.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WmxSitemapSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['sitemaps'],
    }),
    validator('param', v.object({ siteUrl: v.string(), feedpath: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath',
    describeRoute({
      description: 'Submits a sitemap for a site.',
      operationId: 'webmasters.sitemaps.submit',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
      tags: ['sitemaps'],
    }),
    validator('param', v.object({ siteUrl: v.string(), feedpath: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath',
    describeRoute({
      description:
        'Deletes a sitemap from the Sitemaps report. Does not stop Google from crawling this sitemap or the URLs that were previously crawled in the deleted sitemap.',
      operationId: 'webmasters.sitemaps.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
      ],
      tags: ['sitemaps'],
    }),
    validator('param', v.object({ siteUrl: v.string(), feedpath: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
