import { Hono } from 'hono'
import { getActionDeleteRoleHandler, postActionDeleteRoleHandler } from '../routes'

export const actionDeleteRoleHandler = new Hono()
  .get(
    '/#Action=DeleteRole',
    getActionDeleteRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteRole',
    postActionDeleteRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
