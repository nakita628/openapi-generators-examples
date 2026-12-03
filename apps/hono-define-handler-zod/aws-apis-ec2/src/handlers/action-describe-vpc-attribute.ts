import { Hono } from 'hono'
import {
  getActionDescribeVpcAttributeHandler,
  postActionDescribeVpcAttributeHandler,
} from '../routes'

export const actionDescribeVpcAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeVpcAttribute',
    getActionDescribeVpcAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcAttribute',
    postActionDescribeVpcAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
