import { Hono } from 'hono'
import {
  getActionDescribeInstanceHealthHandler,
  postActionDescribeInstanceHealthHandler,
} from '../routes'

export const actionDescribeInstanceHealthHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceHealth',
    getActionDescribeInstanceHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceHealth',
    postActionDescribeInstanceHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
