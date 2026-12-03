import { Hono } from 'hono'
import { getActivityLogsHandler, getActivityLogsActivityIdHandler } from '../routes'

export const activityLogsHandler = new Hono()
  .get(
    '/activity_logs',
    getActivityLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/activity_logs/:activity_id',
    getActivityLogsActivityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
