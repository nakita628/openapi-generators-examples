import { Hono } from 'hono'
import {
  getActionDescribeStackSetOperationHandler,
  postActionDescribeStackSetOperationHandler,
} from '../routes'

export const actionDescribeStackSetOperationHandler = new Hono()
  .get(
    '/#Action=DescribeStackSetOperation',
    getActionDescribeStackSetOperationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStackSetOperation',
    postActionDescribeStackSetOperationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
