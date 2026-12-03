import { Hono } from 'hono'
import {
  getActionDescribeExpressionsHandler,
  postActionDescribeExpressionsHandler,
} from '../routes'

export const actionDescribeExpressionsHandler = new Hono()
  .get(
    '/#Action=DescribeExpressions',
    getActionDescribeExpressionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeExpressions',
    postActionDescribeExpressionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
