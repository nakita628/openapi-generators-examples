import { Hono } from 'hono'
import {
  getActionDescribeNatGatewaysHandler,
  postActionDescribeNatGatewaysHandler,
} from '../routes'

export const actionDescribeNatGatewaysHandler = new Hono()
  .get(
    '/#Action=DescribeNatGateways',
    getActionDescribeNatGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeNatGateways',
    postActionDescribeNatGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
