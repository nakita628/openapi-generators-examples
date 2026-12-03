import { Hono } from 'hono'
import {
  getActionDescribeTargetHealthHandler,
  postActionDescribeTargetHealthHandler,
} from '../routes'

export const actionDescribeTargetHealthHandler = new Hono()
  .get(
    '/#Action=DescribeTargetHealth',
    getActionDescribeTargetHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTargetHealth',
    postActionDescribeTargetHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
