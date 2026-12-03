import { Hono } from 'hono'
import { getActionGetDashboardHandler, postActionGetDashboardHandler } from '../routes'

export const actionGetDashboardHandler = new Hono()
  .get(
    '/#Action=GetDashboard',
    getActionGetDashboardHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetDashboard',
    postActionGetDashboardHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
