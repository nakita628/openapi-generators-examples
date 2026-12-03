import { Hono } from 'hono'
import { getActionDeletePolicyHandler, postActionDeletePolicyHandler } from '../routes'

export const actionDeletePolicyHandler = new Hono()
  .get(
    '/#Action=DeletePolicy',
    getActionDeletePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeletePolicy',
    postActionDeletePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
