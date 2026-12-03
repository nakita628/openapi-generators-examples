import { Hono } from 'hono'
import {
  getActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler,
  postActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler,
} from '../routes'

export const actionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    getActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    postActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
