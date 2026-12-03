import { Hono } from 'hono'
import { getActionDeleteUserGroupHandler, postActionDeleteUserGroupHandler } from '../routes'

export const actionDeleteUserGroupHandler = new Hono()
  .get(
    '/#Action=DeleteUserGroup',
    getActionDeleteUserGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteUserGroup',
    postActionDeleteUserGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
