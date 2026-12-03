import { Hono } from 'hono'
import { getActionModifyUserGroupHandler, postActionModifyUserGroupHandler } from '../routes'

export const actionModifyUserGroupHandler = new Hono()
  .get(
    '/#Action=ModifyUserGroup',
    getActionModifyUserGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyUserGroup',
    postActionModifyUserGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
