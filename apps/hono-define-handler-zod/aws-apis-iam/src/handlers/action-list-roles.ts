import { Hono } from 'hono'
import { getActionListRolesHandler, postActionListRolesHandler } from '../routes'

export const actionListRolesHandler = new Hono()
  .get(
    '/#Action=ListRoles',
    getActionListRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListRoles',
    postActionListRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
