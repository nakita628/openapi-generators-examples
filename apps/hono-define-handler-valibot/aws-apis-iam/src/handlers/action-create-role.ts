import { Hono } from 'hono'
import { getActionCreateRoleHandler, postActionCreateRoleHandler } from '../routes'

export const actionCreateRoleHandler = new Hono()
  .get(
    '/#Action=CreateRole',
    getActionCreateRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateRole',
    postActionCreateRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
