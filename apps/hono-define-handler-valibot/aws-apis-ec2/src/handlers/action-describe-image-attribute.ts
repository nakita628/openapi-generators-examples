import { Hono } from 'hono'
import {
  getActionDescribeImageAttributeHandler,
  postActionDescribeImageAttributeHandler,
} from '../routes'

export const actionDescribeImageAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeImageAttribute',
    getActionDescribeImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeImageAttribute',
    postActionDescribeImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
