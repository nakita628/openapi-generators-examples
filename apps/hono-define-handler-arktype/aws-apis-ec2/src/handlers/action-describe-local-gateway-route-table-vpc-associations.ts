import { Hono } from 'hono'
import {
  getActionDescribeLocalGatewayRouteTableVpcAssociationsHandler,
  postActionDescribeLocalGatewayRouteTableVpcAssociationsHandler,
} from '../routes'

export const actionDescribeLocalGatewayRouteTableVpcAssociationsHandler = new Hono()
  .get(
    '/#Action=DescribeLocalGatewayRouteTableVpcAssociations',
    getActionDescribeLocalGatewayRouteTableVpcAssociationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DescribeLocalGatewayRouteTableVpcAssociations',
    postActionDescribeLocalGatewayRouteTableVpcAssociationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
