import { Hono } from 'hono'
import { getLogsHandler } from '../routes'

export const logsHandler = new Hono().get(
  '/logs',
  getLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
