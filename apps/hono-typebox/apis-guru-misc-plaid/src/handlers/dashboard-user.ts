import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DashboardUserGetRequestSchema, DashboardUserListRequestSchema } from '../components'

export const dashboardUserHandler = new Hono()
  .post('/dashboard_user/get', tbValidator('json', DashboardUserGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/dashboard_user/list', tbValidator('json', DashboardUserListRequestSchema), (c) => { throw new Error('Not implemented') })
