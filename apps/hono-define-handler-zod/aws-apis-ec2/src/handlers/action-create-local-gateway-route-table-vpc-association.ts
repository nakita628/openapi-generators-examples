import { Hono } from 'hono'
import {
  getActionCreateLocalGatewayRouteTableVpcAssociationHandler,
  postActionCreateLocalGatewayRouteTableVpcAssociationHandler,
} from '../routes'

export const actionCreateLocalGatewayRouteTableVpcAssociationHandler = new Hono()
  .get(
    '/#Action=CreateLocalGatewayRouteTableVpcAssociation',
    getActionCreateLocalGatewayRouteTableVpcAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLocalGatewayRouteTableVpcAssociation',
    postActionCreateLocalGatewayRouteTableVpcAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
