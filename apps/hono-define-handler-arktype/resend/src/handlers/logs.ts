import { Hono } from 'hono'
import { getLogsHandler, getLogsLogIdHandler } from '../routes'

export const logsHandler = new Hono()
  .get(
    '/logs',
    getLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/:log_id',
    getLogsLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
