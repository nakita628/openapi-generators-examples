import { Elysia, t } from 'elysia'
import { ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel } from './model'

export const actionDeletelocalgatewayroutetablevirtualinterfacegroupassociation = new Elysia()
  .get(
    '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel.GET_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationQuery,
      headers:
        ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel.GET_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        description: ' Deletes a local gateway route table virtual interface group association. ',
        operationId: 'GET_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
      },
    },
  )
  .post(
    '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel.POST_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationQuery,
      headers:
        ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel.POST_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        description: ' Deletes a local gateway route table virtual interface group association. ',
        operationId: 'POST_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
      },
    },
  )
