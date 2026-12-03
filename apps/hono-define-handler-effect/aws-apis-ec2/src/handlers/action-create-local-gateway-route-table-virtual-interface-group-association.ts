import { Hono } from 'hono'
import {
  getActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler,
  postActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler,
} from '../routes'

export const actionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler = new Hono()
  .get(
    '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    getActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    postActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
