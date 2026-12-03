import { Hono } from 'hono'
import {
  getActionDescribeOrderableClusterOptionsHandler,
  postActionDescribeOrderableClusterOptionsHandler,
} from '../routes'

export const actionDescribeOrderableClusterOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeOrderableClusterOptions',
    getActionDescribeOrderableClusterOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeOrderableClusterOptions',
    postActionDescribeOrderableClusterOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
