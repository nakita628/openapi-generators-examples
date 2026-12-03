import { Hono } from 'hono'
import {
  getActionDescribeUsageLimitsHandler,
  postActionDescribeUsageLimitsHandler,
} from '../routes'

export const actionDescribeUsageLimitsHandler = new Hono()
  .get(
    '/#Action=DescribeUsageLimits',
    getActionDescribeUsageLimitsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeUsageLimits',
    postActionDescribeUsageLimitsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
