import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatelocalgatewayroutetableModel } from './model'

export const actionCreatelocalgatewayroutetable = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateLocalGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatelocalgatewayroutetableModel.GET_CreateLocalGatewayRouteTableQuery,
    headers: ActionCreatelocalgatewayroutetableModel.GET_CreateLocalGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Creates a local gateway route table. ',
      operationId: 'GET_CreateLocalGatewayRouteTable',
    },
  })
  .post('/#Action=CreateLocalGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatelocalgatewayroutetableModel.POST_CreateLocalGatewayRouteTableQuery,
    headers: ActionCreatelocalgatewayroutetableModel.POST_CreateLocalGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Creates a local gateway route table. ',
      operationId: 'POST_CreateLocalGatewayRouteTable',
    },
  })
