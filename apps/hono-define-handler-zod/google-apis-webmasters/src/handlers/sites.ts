import { Hono } from 'hono'
import {
  getSitesHandler,
  getSitesSiteUrlHandler,
  putSitesSiteUrlHandler,
  deleteSitesSiteUrlHandler,
  postSitesSiteUrlSearchAnalyticsQueryHandler,
  getSitesSiteUrlSitemapsHandler,
  getSitesSiteUrlSitemapsFeedpathHandler,
  putSitesSiteUrlSitemapsFeedpathHandler,
  deleteSitesSiteUrlSitemapsFeedpathHandler,
} from '../routes'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    getSitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteUrl',
    getSitesSiteUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:siteUrl',
    putSitesSiteUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:siteUrl',
    deleteSitesSiteUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:siteUrl/searchAnalytics/query',
    postSitesSiteUrlSearchAnalyticsQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteUrl/sitemaps',
    getSitesSiteUrlSitemapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteUrl/sitemaps/:feedpath',
    getSitesSiteUrlSitemapsFeedpathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:siteUrl/sitemaps/:feedpath',
    putSitesSiteUrlSitemapsFeedpathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:siteUrl/sitemaps/:feedpath',
    deleteSitesSiteUrlSitemapsFeedpathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
