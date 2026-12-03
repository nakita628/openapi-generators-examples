import { Hono } from 'hono'
import { getEventLogsHandler, getEventLogsEventLogIdHandler } from '../routes'

export const eventLogsHandler = new Hono()
  .get(
    '/eventLogs',
    getEventLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventLogs/:event_log_id',
    getEventLogsEventLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
