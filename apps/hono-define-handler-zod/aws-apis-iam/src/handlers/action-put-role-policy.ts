import { Hono } from 'hono'
import { getActionPutRolePolicyHandler, postActionPutRolePolicyHandler } from '../routes'

export const actionPutRolePolicyHandler = new Hono()
  .get(
    '/#Action=PutRolePolicy',
    getActionPutRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutRolePolicy',
    postActionPutRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
