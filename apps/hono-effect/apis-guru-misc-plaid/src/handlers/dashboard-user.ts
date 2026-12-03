import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DashboardUserGetRequestSchema, DashboardUserListRequestSchema } from '../components'

export const dashboardUserHandler = new Hono()
  .post(
    '/dashboard_user/get',
    sValidator('json', Schema.toStandardSchemaV1(DashboardUserGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboard_user/list',
    sValidator('json', Schema.toStandardSchemaV1(DashboardUserListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
