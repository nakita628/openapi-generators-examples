import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewaysHandler,
  postActionDescribeTransitGatewaysHandler,
} from '../routes'

export const actionDescribeTransitGatewaysHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGateways',
    getActionDescribeTransitGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGateways',
    postActionDescribeTransitGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
