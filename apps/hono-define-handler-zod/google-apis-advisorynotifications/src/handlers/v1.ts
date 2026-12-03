import { Hono } from 'hono'
import { getV1NameHandler, getV1ParentNotificationsHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/notifications',
    getV1ParentNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
