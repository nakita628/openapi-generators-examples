import { Hono } from 'hono'
import { getActionDeleteUserHandler, postActionDeleteUserHandler } from '../routes'

export const actionDeleteUserHandler = new Hono()
  .get(
    '/#Action=DeleteUser',
    getActionDeleteUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteUser',
    postActionDeleteUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
