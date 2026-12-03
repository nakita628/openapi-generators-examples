import { Hono } from 'hono'
import { getActionMonitorInstancesHandler, postActionMonitorInstancesHandler } from '../routes'

export const actionMonitorInstancesHandler = new Hono()
  .get(
    '/#Action=MonitorInstances',
    getActionMonitorInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=MonitorInstances',
    postActionMonitorInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
