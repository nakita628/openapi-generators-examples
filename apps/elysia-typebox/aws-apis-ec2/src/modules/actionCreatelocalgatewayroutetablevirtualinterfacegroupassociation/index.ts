import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel } from './model'

export const actionCreatelocalgatewayroutetablevirtualinterfacegroupassociation = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get(
    '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel.GET_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationQuery,
      headers:
        ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel.GET_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        description: ' Creates a local gateway route table virtual interface group association. ',
        operationId: 'GET_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
      },
    },
  )
  .post(
    '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel.POST_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationQuery,
      headers:
        ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel.POST_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        description: ' Creates a local gateway route table virtual interface group association. ',
        operationId: 'POST_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
      },
    },
  )
