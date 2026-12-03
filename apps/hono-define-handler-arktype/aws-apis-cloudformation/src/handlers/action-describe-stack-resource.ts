import { Hono } from 'hono'
import {
  getActionDescribeStackResourceHandler,
  postActionDescribeStackResourceHandler,
} from '../routes'

export const actionDescribeStackResourceHandler = new Hono()
  .get(
    '/#Action=DescribeStackResource',
    getActionDescribeStackResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStackResource',
    postActionDescribeStackResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
