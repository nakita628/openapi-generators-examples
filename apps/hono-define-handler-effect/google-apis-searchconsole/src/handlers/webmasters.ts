import { Hono } from 'hono'
import {
  getWebmastersV3SitesHandler,
  getWebmastersV3SitesSiteUrlHandler,
  putWebmastersV3SitesSiteUrlHandler,
  deleteWebmastersV3SitesSiteUrlHandler,
  postWebmastersV3SitesSiteUrlSearchAnalyticsQueryHandler,
  getWebmastersV3SitesSiteUrlSitemapsHandler,
  getWebmastersV3SitesSiteUrlSitemapsFeedpathHandler,
  putWebmastersV3SitesSiteUrlSitemapsFeedpathHandler,
  deleteWebmastersV3SitesSiteUrlSitemapsFeedpathHandler,
} from '../routes'

export const webmastersHandler = new Hono()
  .get(
    '/webmasters/v3/sites',
    getWebmastersV3SitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webmasters/v3/sites/:siteUrl',
    getWebmastersV3SitesSiteUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webmasters/v3/sites/:siteUrl',
    putWebmastersV3SitesSiteUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webmasters/v3/sites/:siteUrl',
    deleteWebmastersV3SitesSiteUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webmasters/v3/sites/:siteUrl/searchAnalytics/query',
    postWebmastersV3SitesSiteUrlSearchAnalyticsQueryHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/webmasters/v3/sites/:siteUrl/sitemaps',
    getWebmastersV3SitesSiteUrlSitemapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath',
    getWebmastersV3SitesSiteUrlSitemapsFeedpathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath',
    putWebmastersV3SitesSiteUrlSitemapsFeedpathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webmasters/v3/sites/:siteUrl/sitemaps/:feedpath',
    deleteWebmastersV3SitesSiteUrlSitemapsFeedpathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
