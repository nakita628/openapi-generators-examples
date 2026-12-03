import { Hono } from 'hono'
import { postMonitorDepGraphHandler } from '../routes'

export const monitorHandler = new Hono().post(
  '/monitor/dep-graph',
  postMonitorDepGraphHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
