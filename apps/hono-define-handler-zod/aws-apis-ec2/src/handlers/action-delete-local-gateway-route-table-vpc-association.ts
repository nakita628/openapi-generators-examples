import { Hono } from 'hono'
import {
  getActionDeleteLocalGatewayRouteTableVpcAssociationHandler,
  postActionDeleteLocalGatewayRouteTableVpcAssociationHandler,
} from '../routes'

export const actionDeleteLocalGatewayRouteTableVpcAssociationHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    getActionDeleteLocalGatewayRouteTableVpcAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    postActionDeleteLocalGatewayRouteTableVpcAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
