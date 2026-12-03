import { Hono } from 'hono'
import { getActionUpdateRoleHandler, postActionUpdateRoleHandler } from '../routes'

export const actionUpdateRoleHandler = new Hono()
  .get(
    '/#Action=UpdateRole',
    getActionUpdateRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateRole',
    postActionUpdateRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
