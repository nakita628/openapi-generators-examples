import { Hono } from 'hono'
import { getActionGetRoleHandler, postActionGetRoleHandler } from '../routes'

export const actionGetRoleHandler = new Hono()
  .get(
    '/#Action=GetRole',
    getActionGetRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetRole',
    postActionGetRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
