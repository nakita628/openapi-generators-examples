import { Hono } from 'hono'
import {
  getVVersionAreasHandler,
  getVVersionAreasAreaIdsHandler,
  getVVersionQualityDailyHandler,
  getVVersionQualityOverallHandler,
  getVVersionReportsReportTypeHandler,
  getVVersionReportsStartDateToEndDateReportTypeHandler,
  getVVersionSitesHandler,
  getVVersionSitesSiteIdsHandler,
  getVVersionSitetypesHandler,
  getVVersionSitetypesSiteTypeIdSitesHandler,
} from '../routes'

export const vversionHandler = new Hono()
  .get(
    '/v:version/areas',
    getVVersionAreasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/areas/:area_Ids',
    getVVersionAreasAreaIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/quality/daily',
    getVVersionQualityDailyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/quality/overall',
    getVVersionQualityOverallHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/reports/:report_type',
    getVVersionReportsReportTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/reports/:start_date/to/:end_date/:report_type',
    getVVersionReportsStartDateToEndDateReportTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/sites',
    getVVersionSitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/sites/:site_Ids',
    getVVersionSitesSiteIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/sitetypes',
    getVVersionSitetypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v:version/sitetypes/:siteType_Id/sites',
    getVVersionSitetypesSiteTypeIdSitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
