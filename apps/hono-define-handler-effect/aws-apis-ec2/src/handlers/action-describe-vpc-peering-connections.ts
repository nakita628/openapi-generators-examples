import { Hono } from 'hono'
import {
  getActionDescribeVpcPeeringConnectionsHandler,
  postActionDescribeVpcPeeringConnectionsHandler,
} from '../routes'

export const actionDescribeVpcPeeringConnectionsHandler = new Hono()
  .get(
    '/#Action=DescribeVpcPeeringConnections',
    getActionDescribeVpcPeeringConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcPeeringConnections',
    postActionDescribeVpcPeeringConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
