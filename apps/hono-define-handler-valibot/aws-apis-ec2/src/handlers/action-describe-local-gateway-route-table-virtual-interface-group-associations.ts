import { Hono } from 'hono'
import {
  getActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHandler,
  postActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHandler,
} from '../routes'

export const actionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHandler =
  new Hono()
    .get(
      '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      getActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHandler(
        async (c, { query, header }) => { throw new Error('Not implemented') },
      ),
    )
    .post(
      '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      postActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHandler(
        async (c, { query, header }) => { throw new Error('Not implemented') },
      ),
    )
