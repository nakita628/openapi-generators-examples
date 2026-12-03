import { Hono } from 'hono'
import {
  getActionDescribeAccountLimitsHandler,
  postActionDescribeAccountLimitsHandler,
} from '../routes'

export const actionDescribeAccountLimitsHandler = new Hono()
  .get(
    '/#Action=DescribeAccountLimits',
    getActionDescribeAccountLimitsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAccountLimits',
    postActionDescribeAccountLimitsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
