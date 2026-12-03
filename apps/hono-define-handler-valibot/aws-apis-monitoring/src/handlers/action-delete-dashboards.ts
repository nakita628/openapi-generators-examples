import { Hono } from 'hono'
import { getActionDeleteDashboardsHandler, postActionDeleteDashboardsHandler } from '../routes'

export const actionDeleteDashboardsHandler = new Hono()
  .get(
    '/#Action=DeleteDashboards',
    getActionDeleteDashboardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDashboards',
    postActionDeleteDashboardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
