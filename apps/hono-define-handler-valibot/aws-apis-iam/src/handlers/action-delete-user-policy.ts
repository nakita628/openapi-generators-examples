import { Hono } from 'hono'
import { getActionDeleteUserPolicyHandler, postActionDeleteUserPolicyHandler } from '../routes'

export const actionDeleteUserPolicyHandler = new Hono()
  .get(
    '/#Action=DeleteUserPolicy',
    getActionDeleteUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteUserPolicy',
    postActionDeleteUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
