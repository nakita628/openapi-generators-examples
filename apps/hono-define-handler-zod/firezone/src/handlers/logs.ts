import { Hono } from 'hono'
import { getLogsLogIdHandler, getLogsHandler } from '../routes'

export const logsHandler = new Hono()
  .get(
    '/logs/:log_id',
    getLogsLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs',
    getLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
