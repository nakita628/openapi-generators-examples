import { Hono } from 'hono'
import { getActionListUsersHandler, postActionListUsersHandler } from '../routes'

export const actionListUsersHandler = new Hono()
  .get(
    '/#Action=ListUsers',
    getActionListUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListUsers',
    postActionListUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
