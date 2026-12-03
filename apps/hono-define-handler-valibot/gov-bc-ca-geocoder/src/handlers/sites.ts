import { Hono } from 'hono'
import {
  getSitesNearOutputFormatHandler,
  getSitesNearestOutputFormatHandler,
  getSitesWithinOutputFormatHandler,
  getSitesSiteIDOutputFormatHandler,
  getSitesSiteIDSubsitesOutputFormatHandler,
} from '../routes'

export const sitesHandler = new Hono()
  .get(
    '/sites/near.:outputFormat',
    getSitesNearOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/nearest.:outputFormat',
    getSitesNearestOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/within.:outputFormat',
    getSitesWithinOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteID.:outputFormat',
    getSitesSiteIDOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteID/subsites.:outputFormat',
    getSitesSiteIDSubsitesOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
