import { Hono } from 'hono'
import { getActionUntagRoleHandler, postActionUntagRoleHandler } from '../routes'

export const actionUntagRoleHandler = new Hono()
  .get(
    '/#Action=UntagRole',
    getActionUntagRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagRole',
    postActionUntagRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
