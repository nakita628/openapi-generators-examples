import { Hono } from 'hono'
import {
  getActionDescribeTransitGatewayConnectPeersHandler,
  postActionDescribeTransitGatewayConnectPeersHandler,
} from '../routes'

export const actionDescribeTransitGatewayConnectPeersHandler = new Hono()
  .get(
    '/#Action=DescribeTransitGatewayConnectPeers',
    getActionDescribeTransitGatewayConnectPeersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTransitGatewayConnectPeers',
    postActionDescribeTransitGatewayConnectPeersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
