import { Hono } from 'hono'
import { getActionDeleteRolePolicyHandler, postActionDeleteRolePolicyHandler } from '../routes'

export const actionDeleteRolePolicyHandler = new Hono()
  .get(
    '/#Action=DeleteRolePolicy',
    getActionDeleteRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteRolePolicy',
    postActionDeleteRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
