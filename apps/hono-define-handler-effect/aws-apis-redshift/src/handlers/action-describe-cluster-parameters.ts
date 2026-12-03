import { Hono } from 'hono'
import {
  getActionDescribeClusterParametersHandler,
  postActionDescribeClusterParametersHandler,
} from '../routes'

export const actionDescribeClusterParametersHandler = new Hono()
  .get(
    '/#Action=DescribeClusterParameters',
    getActionDescribeClusterParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusterParameters',
    postActionDescribeClusterParametersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
