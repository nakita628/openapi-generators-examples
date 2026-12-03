import { Hono } from 'hono'
import { getAppIdLogsHandler } from '../routes'

export const appHandler = new Hono().get(
  '/app/:id/logs',
  getAppIdLogsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
