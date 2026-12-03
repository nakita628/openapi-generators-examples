import { Hono } from 'hono'
import {
  getActionDescribeLocalGatewayVirtualInterfacesHandler,
  postActionDescribeLocalGatewayVirtualInterfacesHandler,
} from '../routes'

export const actionDescribeLocalGatewayVirtualInterfacesHandler = new Hono()
  .get(
    '/#Action=DescribeLocalGatewayVirtualInterfaces',
    getActionDescribeLocalGatewayVirtualInterfacesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLocalGatewayVirtualInterfaces',
    postActionDescribeLocalGatewayVirtualInterfacesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
