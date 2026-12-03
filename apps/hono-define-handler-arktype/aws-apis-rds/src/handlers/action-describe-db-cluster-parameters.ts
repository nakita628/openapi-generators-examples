import { Hono } from 'hono'
import {
  getActionDescribeDBClusterParametersHandler,
  postActionDescribeDBClusterParametersHandler,
} from '../routes'

export const actionDescribeDbClusterParametersHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterParameters',
    getActionDescribeDBClusterParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBClusterParameters',
    postActionDescribeDBClusterParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
