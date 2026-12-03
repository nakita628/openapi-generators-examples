import { Hono } from 'hono'
import { getServiceLogsListFilesHandler, getServiceLogsGetLogFilePathHandler } from '../routes'

export const serviceLogsHandler = new Hono()
  .get(
    '/service_logs/list_files',
    getServiceLogsListFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_logs/get_log_file/:path',
    getServiceLogsGetLogFilePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
