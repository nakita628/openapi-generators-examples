import { Hono } from 'hono'
import { getLogsLogIdIndexHandler } from '../routes'

export const logsHandler = new Hono().get(
  '/logs/:log_id/',
  getLogsLogIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
