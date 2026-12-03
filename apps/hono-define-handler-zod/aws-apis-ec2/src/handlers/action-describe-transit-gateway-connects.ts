import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayConnectsHandler,
  postActionDescribeTransitGatewayConnectsHandler,
} from '../routes'

export const actionDescribeTransitGatewayConnectsHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayConnects',
    getActionDescribeTransitGatewayConnectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGatewayConnects',
    postActionDescribeTransitGatewayConnectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
