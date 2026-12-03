import { Hono } from 'hono'
import { getActionModifyUsageLimitHandler, postActionModifyUsageLimitHandler } from '../routes'

export const actionModifyUsageLimitHandler = new Hono()
  .get(
    '/#Action=ModifyUsageLimit',
    getActionModifyUsageLimitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyUsageLimit',
    postActionModifyUsageLimitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
