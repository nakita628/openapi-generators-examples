import { Hono } from 'hono'
import { getActionSetStackPolicyHandler, postActionSetStackPolicyHandler } from '../routes'

export const actionSetStackPolicyHandler = new Hono()
  .get(
    '/#Action=SetStackPolicy',
    getActionSetStackPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetStackPolicy',
    postActionSetStackPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
