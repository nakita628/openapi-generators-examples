import { Hono } from 'hono'
import { getLogsHandler } from '../routes'

export const logsHandler = new Hono().get(
  '/logs',
  getLogsHandler(async (c) => { throw new Error('Not implemented') }),
)
