import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DashboardUserGetRequestSchema, DashboardUserListRequestSchema } from '../components'

export const dashboardUserHandler = new Hono()
  .post('/dashboard_user/get', sValidator('json', DashboardUserGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/dashboard_user/list', sValidator('json', DashboardUserListRequestSchema), (c) => { throw new Error('Not implemented') })
