import { Hono } from 'hono'
import {
  getActionDescribeOptionGroupOptionsHandler,
  postActionDescribeOptionGroupOptionsHandler,
} from '../routes'

export const actionDescribeOptionGroupOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeOptionGroupOptions',
    getActionDescribeOptionGroupOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeOptionGroupOptions',
    postActionDescribeOptionGroupOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
