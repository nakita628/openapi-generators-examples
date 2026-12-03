import { Hono } from 'hono'
import {
  getActionDescribeDBParametersHandler,
  postActionDescribeDBParametersHandler,
} from '../routes'

export const actionDescribeDbParametersHandler = new Hono()
  .get(
    '/#Action=DescribeDBParameters',
    getActionDescribeDBParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBParameters',
    postActionDescribeDBParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
