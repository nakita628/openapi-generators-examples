import { Hono } from 'hono'
import { getPadUsersCountHandler, postPadUsersCountHandler } from '../routes'

export const padUsersCountHandler = new Hono()
  .get(
    '/padUsersCount',
    getPadUsersCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/padUsersCount',
    postPadUsersCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
