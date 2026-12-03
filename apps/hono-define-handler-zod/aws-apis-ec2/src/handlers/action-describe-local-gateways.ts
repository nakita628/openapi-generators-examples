import { Hono } from 'hono'
import {
  getActionDescribeLocalGatewaysHandler,
  postActionDescribeLocalGatewaysHandler,
} from '../routes'

export const actionDescribeLocalGatewaysHandler = new Hono()
  .get(
    '/#Action=DescribeLocalGateways',
    getActionDescribeLocalGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLocalGateways',
    postActionDescribeLocalGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
