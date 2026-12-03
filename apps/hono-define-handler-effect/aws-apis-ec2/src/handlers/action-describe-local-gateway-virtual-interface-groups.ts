import { Hono } from 'hono'
import {
  getActionDescribeLocalGatewayVirtualInterfaceGroupsHandler,
  postActionDescribeLocalGatewayVirtualInterfaceGroupsHandler,
} from '../routes'

export const actionDescribeLocalGatewayVirtualInterfaceGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeLocalGatewayVirtualInterfaceGroups',
    getActionDescribeLocalGatewayVirtualInterfaceGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLocalGatewayVirtualInterfaceGroups',
    postActionDescribeLocalGatewayVirtualInterfaceGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
