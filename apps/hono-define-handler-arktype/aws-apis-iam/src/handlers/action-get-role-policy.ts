import { Hono } from 'hono'
import { getActionGetRolePolicyHandler, postActionGetRolePolicyHandler } from '../routes'

export const actionGetRolePolicyHandler = new Hono()
  .get(
    '/#Action=GetRolePolicy',
    getActionGetRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetRolePolicy',
    postActionGetRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
