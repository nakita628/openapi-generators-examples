import { Hono } from 'hono'
import { getActionListDashboardsHandler, postActionListDashboardsHandler } from '../routes'

export const actionListDashboardsHandler = new Hono()
  .get(
    '/#Action=ListDashboards',
    getActionListDashboardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListDashboards',
    postActionListDashboardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
