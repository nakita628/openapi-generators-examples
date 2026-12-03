import { Hono } from 'hono'
import { postDashboardUserGetHandler, postDashboardUserListHandler } from '../routes'

export const dashboardUserHandler = new Hono()
  .post(
    '/dashboard_user/get',
    postDashboardUserGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboard_user/list',
    postDashboardUserListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
