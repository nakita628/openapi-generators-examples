import { Hono } from 'hono'
import { getActionTagRoleHandler, postActionTagRoleHandler } from '../routes'

export const actionTagRoleHandler = new Hono()
  .get(
    '/#Action=TagRole',
    getActionTagRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagRole',
    postActionTagRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
