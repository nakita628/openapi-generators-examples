import { Hono } from 'hono'
import { getActionGetUserPolicyHandler, postActionGetUserPolicyHandler } from '../routes'

export const actionGetUserPolicyHandler = new Hono()
  .get(
    '/#Action=GetUserPolicy',
    getActionGetUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetUserPolicy',
    postActionGetUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
