import { Hono } from 'hono'
import { getLogsServiceHandler } from '../routes'

export const logsHandler = new Hono().get(
  '/logs/:service',
  getLogsServiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
