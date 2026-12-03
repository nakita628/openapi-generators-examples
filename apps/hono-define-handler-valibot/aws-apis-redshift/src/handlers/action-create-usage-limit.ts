import { Hono } from 'hono'
import { getActionCreateUsageLimitHandler, postActionCreateUsageLimitHandler } from '../routes'

export const actionCreateUsageLimitHandler = new Hono()
  .get(
    '/#Action=CreateUsageLimit',
    getActionCreateUsageLimitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateUsageLimit',
    postActionCreateUsageLimitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
