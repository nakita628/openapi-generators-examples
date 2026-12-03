import { Hono } from 'hono'
import { getActionTagPolicyHandler, postActionTagPolicyHandler } from '../routes'

export const actionTagPolicyHandler = new Hono()
  .get(
    '/#Action=TagPolicy',
    getActionTagPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagPolicy',
    postActionTagPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
