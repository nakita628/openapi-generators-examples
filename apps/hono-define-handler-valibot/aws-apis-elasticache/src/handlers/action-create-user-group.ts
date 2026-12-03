import { Hono } from 'hono'
import { getActionCreateUserGroupHandler, postActionCreateUserGroupHandler } from '../routes'

export const actionCreateUserGroupHandler = new Hono()
  .get(
    '/#Action=CreateUserGroup',
    getActionCreateUserGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateUserGroup',
    postActionCreateUserGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
