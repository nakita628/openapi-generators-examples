import { Hono } from 'hono'
import { getLogsSocketAppIdHandler } from '../routes'

export const logsSocketHandler = new Hono().get(
  '/logs-socket/:appId',
  getLogsSocketAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
