import { Hono } from 'hono'
import {
  getActionDescribeEgressOnlyInternetGatewaysHandler,
  postActionDescribeEgressOnlyInternetGatewaysHandler,
} from '../routes'

export const actionDescribeEgressOnlyInternetGatewaysHandler = new Hono()
  .get(
    '/#Action=DescribeEgressOnlyInternetGateways',
    getActionDescribeEgressOnlyInternetGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEgressOnlyInternetGateways',
    postActionDescribeEgressOnlyInternetGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
