import { Hono } from 'hono'
import { getActionListPolicyVersionsHandler, postActionListPolicyVersionsHandler } from '../routes'

export const actionListPolicyVersionsHandler = new Hono()
  .get(
    '/#Action=ListPolicyVersions',
    getActionListPolicyVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListPolicyVersions',
    postActionListPolicyVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
