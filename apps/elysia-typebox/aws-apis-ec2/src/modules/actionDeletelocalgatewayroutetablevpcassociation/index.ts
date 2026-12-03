import { Elysia, t } from 'elysia'
import { ActionDeletelocalgatewayroutetablevpcassociationModel } from './model'

export const actionDeletelocalgatewayroutetablevpcassociation = new Elysia()
  .get('/#Action=DeleteLocalGatewayRouteTableVpcAssociation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletelocalgatewayroutetablevpcassociationModel.GET_DeleteLocalGatewayRouteTableVpcAssociationQuery,
    headers:
      ActionDeletelocalgatewayroutetablevpcassociationModel.GET_DeleteLocalGatewayRouteTableVpcAssociationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified association between a VPC and local gateway route table.',
      operationId: 'GET_DeleteLocalGatewayRouteTableVpcAssociation',
    },
  })
  .post('/#Action=DeleteLocalGatewayRouteTableVpcAssociation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletelocalgatewayroutetablevpcassociationModel.POST_DeleteLocalGatewayRouteTableVpcAssociationQuery,
    headers:
      ActionDeletelocalgatewayroutetablevpcassociationModel.POST_DeleteLocalGatewayRouteTableVpcAssociationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified association between a VPC and local gateway route table.',
      operationId: 'POST_DeleteLocalGatewayRouteTableVpcAssociation',
    },
  })
