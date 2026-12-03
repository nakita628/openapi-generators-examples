import { Hono } from 'hono'
import { getActionPutDashboardHandler, postActionPutDashboardHandler } from '../routes'

export const actionPutDashboardHandler = new Hono()
  .get(
    '/#Action=PutDashboard',
    getActionPutDashboardHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutDashboard',
    postActionPutDashboardHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
