import { Hono } from 'hono'
import { getActionDetachRolePolicyHandler, postActionDetachRolePolicyHandler } from '../routes'

export const actionDetachRolePolicyHandler = new Hono()
  .get(
    '/#Action=DetachRolePolicy',
    getActionDetachRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachRolePolicy',
    postActionDetachRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
