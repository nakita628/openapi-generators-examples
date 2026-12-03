import { Hono } from 'hono'
import {
  getActionDescribeVpcEndpointConnectionsHandler,
  postActionDescribeVpcEndpointConnectionsHandler,
} from '../routes'

export const actionDescribeVpcEndpointConnectionsHandler = new Hono()
  .get(
    '/#Action=DescribeVpcEndpointConnections',
    getActionDescribeVpcEndpointConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcEndpointConnections',
    postActionDescribeVpcEndpointConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
