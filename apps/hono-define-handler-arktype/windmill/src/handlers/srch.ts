import { Hono } from 'hono'
import {
  getSrchWWorkspaceIndexSearchJobHandler,
  getSrchIndexSearchServiceLogsHandler,
  getSrchIndexSearchCountServiceLogsHandler,
  getSrchIndexStorageDiskHandler,
} from '../routes'

export const srchHandler = new Hono()
  .get(
    '/srch/w/:workspace/index/search/job',
    getSrchWWorkspaceIndexSearchJobHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/srch/index/search/service_logs',
    getSrchIndexSearchServiceLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/srch/index/search/count_service_logs',
    getSrchIndexSearchCountServiceLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/srch/index/storage/disk',
    getSrchIndexStorageDiskHandler(async (c) => { throw new Error('Not implemented') }),
  )
