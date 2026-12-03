import { Hono } from 'hono'
import { getActionDeleteUsageLimitHandler, postActionDeleteUsageLimitHandler } from '../routes'

export const actionDeleteUsageLimitHandler = new Hono()
  .get(
    '/#Action=DeleteUsageLimit',
    getActionDeleteUsageLimitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteUsageLimit',
    postActionDeleteUsageLimitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
