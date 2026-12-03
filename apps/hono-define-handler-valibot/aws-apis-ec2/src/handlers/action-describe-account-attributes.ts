import { Hono } from 'hono'
import {
  getActionDescribeAccountAttributesHandler,
  postActionDescribeAccountAttributesHandler,
} from '../routes'

export const actionDescribeAccountAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeAccountAttributes',
    getActionDescribeAccountAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAccountAttributes',
    postActionDescribeAccountAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
