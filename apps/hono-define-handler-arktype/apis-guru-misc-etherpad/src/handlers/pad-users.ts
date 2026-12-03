import { Hono } from 'hono'
import { getPadUsersHandler, postPadUsersHandler } from '../routes'

export const padUsersHandler = new Hono()
  .get(
    '/padUsers',
    getPadUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/padUsers',
    postPadUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
