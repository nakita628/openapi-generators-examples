import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatelocalgatewayroutetablevpcassociationModel } from './model'

export const actionCreatelocalgatewayroutetablevpcassociation = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateLocalGatewayRouteTableVpcAssociation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatelocalgatewayroutetablevpcassociationModel.GET_CreateLocalGatewayRouteTableVpcAssociationQuery,
    headers:
      ActionCreatelocalgatewayroutetablevpcassociationModel.GET_CreateLocalGatewayRouteTableVpcAssociationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Associates the specified VPC with the specified local gateway route table.',
      operationId: 'GET_CreateLocalGatewayRouteTableVpcAssociation',
    },
  })
  .post('/#Action=CreateLocalGatewayRouteTableVpcAssociation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatelocalgatewayroutetablevpcassociationModel.POST_CreateLocalGatewayRouteTableVpcAssociationQuery,
    headers:
      ActionCreatelocalgatewayroutetablevpcassociationModel.POST_CreateLocalGatewayRouteTableVpcAssociationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Associates the specified VPC with the specified local gateway route table.',
      operationId: 'POST_CreateLocalGatewayRouteTableVpcAssociation',
    },
  })
