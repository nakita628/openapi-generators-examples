import { Hono } from 'hono'
import {
  getActionDescribeInternetGatewaysHandler,
  postActionDescribeInternetGatewaysHandler,
} from '../routes'

export const actionDescribeInternetGatewaysHandler = new Hono()
  .get(
    '/#Action=DescribeInternetGateways',
    getActionDescribeInternetGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInternetGateways',
    postActionDescribeInternetGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
