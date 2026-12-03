import { Hono } from 'hono'
import {
  getActionDescribeInstanceAttributeHandler,
  postActionDescribeInstanceAttributeHandler,
} from '../routes'

export const actionDescribeInstanceAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceAttribute',
    getActionDescribeInstanceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceAttribute',
    postActionDescribeInstanceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
