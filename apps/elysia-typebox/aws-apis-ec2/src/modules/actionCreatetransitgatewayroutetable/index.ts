import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetransitgatewayroutetableModel } from './model'

export const actionCreatetransitgatewayroutetable = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTransitGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayroutetableModel.GET_CreateTransitGatewayRouteTableQuery,
    headers: ActionCreatetransitgatewayroutetableModel.GET_CreateTransitGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Creates a route table for the specified transit gateway.',
      operationId: 'GET_CreateTransitGatewayRouteTable',
    },
  })
  .post('/#Action=CreateTransitGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayroutetableModel.POST_CreateTransitGatewayRouteTableQuery,
    headers: ActionCreatetransitgatewayroutetableModel.POST_CreateTransitGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Creates a route table for the specified transit gateway.',
      operationId: 'POST_CreateTransitGatewayRouteTable',
    },
  })
